(() => {
  const controls = document.querySelector('.home-language-switch');
  const english = controls.querySelector('[data-language="en"]');
  const chinese = controls.querySelector('[data-language="zh-CN"]');
  const status = controls.querySelector('[role="status"]');
  const roots = document.querySelectorAll('.page__content, .profile_box, .masthead__menu');
  const bindings = [];
  let pending;

  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script, style, template, noscript, code, pre, svg, .author__name')) continue;
      const original = node.nodeValue;
      const source = original.replace(/\s+/gu, ' ').trim();
      if (/[a-z]{2}/i.test(source)) bindings.push({ node, original, source });
    }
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
    for (const { node, original } of bindings) node.nodeValue = original;
    select('en');
  });

  chinese.addEventListener('click', async () => {
    if (pending || document.documentElement.lang === 'zh-CN') return;
    const request = new AbortController();
    pending = request;
    status.textContent = '正在翻译…';

    try {
      if (!controls.dataset.translationUrl) throw new Error('Translation endpoint is missing');
      const response = await fetch(controls.dataset.translationUrl, {
        cache: 'no-store',
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(90000)])
      });
      if (!response.ok) throw new Error('Translation request failed');
      const translations = await response.json();
      if (pending !== request) return;
      if (!bindings.every(({ source }) => typeof translations[source] === 'string' && translations[source].trim())) {
        throw new Error('Translation is incomplete');
      }

      for (const { node, original, source } of bindings) {
        node.nodeValue = original.match(/^\s*/u)[0] + translations[source] + original.match(/\s*$/u)[0];
      }
      select('zh-CN');
      status.textContent = '';
    } catch {
      if (pending === request) status.textContent = '翻译暂不可用，请重试';
    } finally {
      if (pending === request) pending = undefined;
    }
  });
})();
