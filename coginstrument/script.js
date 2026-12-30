// Text-only translation; media and links are preserved.
const translations=[...document.querySelectorAll('[data-zh]')].map(el=>({el,en:el.textContent,zh:el.dataset.zh}));
const attrs=[...document.querySelectorAll('[data-zh-alt],[data-zh-aria-label]')].flatMap(el=>['alt','aria-label'].filter(a=>el.hasAttribute('data-zh-'+a)).map(a=>({el,a,en:el.getAttribute(a),zh:el.getAttribute('data-zh-'+a)})));
let lang='en',playing=false,copyState='',mediaFailed=false;
const titleEn=document.title,titleZh="CogInstrument：以可操作的因果依赖支持规划任务中的人机协作对齐";
const media=document.querySelector('#demo-media'),mediaButton=document.querySelector('#media-toggle'),poster=media.getAttribute('src');
const t=(en,zh)=>lang==='zh'?zh:en;
function mediaLabel(){mediaButton.textContent=mediaFailed?t('Demo unavailable · retry','演示暂不可用 · 重试'):playing?t('Pause demo Ⅱ','暂停演示 Ⅱ'):t('Play demo ▶','播放演示 ▶');}
function setMedia(value){playing=value;mediaFailed=false;mediaButton.setAttribute('aria-pressed',String(value));mediaLabel();media.src=value?media.dataset.gif:poster;}
mediaButton.addEventListener('click',()=>setMedia(!playing));
media.addEventListener('error',()=>{if(playing){setMedia(false);mediaFailed=true;mediaLabel();}});
function copyLabel(){document.querySelector('#copy-feedback').textContent=copyState==='done'?t('Copied ✓','已复制 ✓'):copyState==='fallback'?t('Select and copy the citation text.','请选择并复制引文文本。'):'';}
document.querySelector('#copy-citation').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.querySelector('#bibtex').textContent);copyState='done';}catch{copyState='fallback';}copyLabel();});
function applyLanguage(value,remember=false){lang=value==='zh'?'zh':'en';document.documentElement.lang=lang==='zh'?'zh-CN':'en';document.title=t(titleEn,titleZh);document.querySelector('meta[name="description"]').content=document.title;document.querySelector('meta[property="og:description"]').content=t('Causal common ground for human–LLM planning.','面向人机协作规划的因果认知基础。');translations.forEach(x=>x.el.textContent=t(x.en,x.zh));attrs.forEach(x=>x.el.setAttribute(x.a,t(x.en,x.zh)));document.querySelector('#lang-zh').setAttribute('aria-pressed',String(lang==='zh'));document.querySelector('#lang-en').setAttribute('aria-pressed',String(lang==='en'));mediaLabel();copyLabel();if(remember){try{localStorage.setItem('coginstrument-language',lang);}catch{}const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);}}
document.querySelector('#lang-zh').addEventListener('click',()=>applyLanguage('zh',true));document.querySelector('#lang-en').addEventListener('click',()=>applyLanguage('en',true));
let saved=null;try{saved=localStorage.getItem('coginstrument-language');}catch{}const query=new URLSearchParams(location.search).get('lang');applyLanguage(query==='zh'||query==='en'?query:saved);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setMedia(true);