(() => {
  const controls = document.querySelector('.home-language-switch');
  const english = controls.querySelector('[data-language="en"]');
  const chinese = controls.querySelector('[data-language="zh-CN"]');
  const status = controls.querySelector('[role="status"]');
  const sections = new Map([['profile', []]]);
  let pending;

  function collect(root, bindings) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node = root.nodeType === Node.TEXT_NODE ? root : walker.nextNode();
    for (; node; node = walker.nextNode()) {
      if (node.parentElement.closest('script, style, template, noscript, code, pre, svg, .author__name')) continue;
      const original = node.nodeValue;
      const source = original.replace(/\s+/gu, ' ').trim();
      if (/[a-z]{2}/i.test(source)) bindings.push({ node, original, source });
    }
  }

  let bindings = sections.get('profile');
  for (const root of document.querySelectorAll('.profile_box, .masthead__menu')) collect(root, bindings);
  let section = 0;
  for (const child of document.querySelector('.page__content').childNodes) {
    if (child.nodeName === 'H1') {
      bindings = [];
      sections.set(String(++section), bindings);
    }
    collect(child, bindings);
  }

  function select(language) {
    document.documentElement.lang = language;
    english.setAttribute('aria-pressed', String(language === 'en'));
    chinese.setAttribute('aria-pressed', String(language === 'zh-CN'));
  }

  english.addEventListener('click', () => {
    pending?.abort();
    pending = undefined;
    status.textContent = '';
    for (const bindings of sections.values()) {
      for (const { node, original } of bindings) node.nodeValue = original;
    }
    select('en');
  });

  async function* readSections(response) {
    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    let line = '';
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const lines = (line + value).split('\n');
        line = lines.pop();
        for (const item of lines) {
          if (item) yield JSON.parse(item);
        }
      }
      if (line) yield JSON.parse(line);
    } finally {
      await reader.cancel().catch(() => {});
      reader.releaseLock();
    }
  }

  chinese.addEventListener('click', async () => {
    if (pending || document.documentElement.lang === 'zh-CN') return;
    const request = new AbortController();
    pending = request;
    status.textContent = '正在翻译个人简介…';

    try {
      const endpoint = new URL(controls.dataset.translationUrl);
      endpoint.searchParams.set('format', 'sections');
      const response = await fetch(endpoint, {
        cache: 'no-store',
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(90000)])
      });
      if (!response.ok) throw new Error('Translation request failed');

      const completed = new Set();
      for await (const { section, translations, failed } of readSections(response)) {
        if (pending !== request) return;
        const bindings = sections.get(section);
        if (!bindings || failed || !bindings.every(({ source }) => typeof translations?.[source] === 'string' && translations[source].trim())) continue;
        for (const { node, original, source } of bindings) {
          node.nodeValue = original.match(/^\s*/u)[0] + translations[source] + original.match(/\s*$/u)[0];
        }
        completed.add(section);
        status.textContent = section === 'profile' ? '正在翻译新闻…' : '正在翻译其他板块…';
      }

      if (completed.size !== sections.size) throw new Error('Translation is incomplete');
      select('zh-CN');
      status.textContent = '';
    } catch {
      if (pending === request) status.textContent = '有些板块未能完成翻译，请重试';
    } finally {
      if (pending === request) pending = undefined;
    }
  });
})();
