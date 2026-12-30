// The static English markup is the source of truth. A Chinese text layer
// changes only text and accessible labels, leaving all links/media intact.
const texts=[...document.querySelectorAll('[data-zh]')].map(el=>({el,en:el.textContent,zh:el.dataset.zh}));
const attrs=[...document.querySelectorAll('[data-zh-alt],[data-zh-aria-label]')].flatMap(el=>
  ['alt','aria-label'].filter(attr=>el.hasAttribute('data-zh-'+attr)).map(attr=>({el,attr,en:el.getAttribute(attr),zh:el.getAttribute('data-zh-'+attr)})));
const metaTranslations=[
  {el:document.querySelector('meta[name="description"]'),zh:'DesignerlyLoop：以策导式推理促进设计意图形成与人机协作对齐。'},
  {el:document.querySelector('meta[property="og:description"]'),zh:'支持迭代式人机协作设计推理的工作空间。ACM DIS 2026。'}
].map(item=>({...item,en:item.el.content}));
const titleEn=document.title;
const titleZh='DesignerlyLoop：以策导式推理形成设计意图';
let language='en';
function translate(en,zh){return language==='zh'?zh:en;}
function getSavedLanguage(){
  try{return localStorage.getItem('designerlyloop-language');}catch{return null;}
}

const media=document.querySelector('#demo-media'), mediaButton=document.querySelector('#media-toggle');
const poster=media.getAttribute('src'),gif=media.dataset.gif;
let playing=false,mediaUnavailable=false;
function updateMediaLabel(){
  mediaButton.textContent=mediaUnavailable?translate('Demo unavailable · retry','演示暂不可用 · 重试'):playing?translate('Pause demo Ⅱ','暂停演示 Ⅱ'):translate('Play demo ▶','播放演示 ▶');
}
function setMedia(play){playing=play;mediaUnavailable=false;mediaButton.setAttribute('aria-pressed',String(play));updateMediaLabel();media.src=play?gif:poster;}
media.addEventListener('error',()=>{if(playing){setMedia(false);mediaUnavailable=true;updateMediaLabel();}});
mediaButton.addEventListener('click',()=>setMedia(!playing));

const traceButton=document.querySelector('#trace-play'),steps=[...document.querySelectorAll('#agent-steps li')],traceResult=document.querySelector('#trace-result');
let tracePlayed=false,copyState='';
function updateTraceLabel(){traceButton.textContent=tracePlayed?translate('Replay sample workflow','重新播放示例工作流'):translate('Play sample workflow','播放示例工作流');}
function displayStep(step,state){step.className=state;step.querySelector('.trace-state').textContent=state==='complete'?translate('Done','已完成'):state==='running'?translate('Working…','执行中…'):translate('Ready','待执行');step.querySelector('.trace-icon').textContent=state==='complete'?'✓':String(steps.indexOf(step)+1).padStart(2,'0');}
traceButton.addEventListener('click',async()=>{
  traceButton.disabled=true;traceResult.hidden=true;steps.forEach(s=>displayStep(s,''));
  const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:580;
  for(const step of steps){displayStep(step,'running');await new Promise(resolve=>setTimeout(resolve,delay));displayStep(step,'complete');}
  traceResult.hidden=false;traceButton.disabled=false;tracePlayed=true;updateTraceLabel();
});
function updateCopyFeedback(){
  document.querySelector('#copy-feedback').textContent=copyState==='copied'?translate('Copied ✓','已复制 ✓'):copyState==='fallback'?translate('Select and copy the citation text.','请选择并复制引文文本。'):'';
}
document.querySelector('#copy-citation').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(document.querySelector('#bibtex').textContent);copyState='copied';}
  catch{copyState='fallback';}
  updateCopyFeedback();
});
function applyLanguage(value,remember=false){
  language=value==='zh'?'zh':'en';
  document.documentElement.lang=language==='zh'?'zh-CN':'en';
  document.title=translate(titleEn,titleZh);
  texts.forEach(({el,en,zh})=>el.textContent=translate(en,zh));
  attrs.forEach(({el,attr,en,zh})=>el.setAttribute(attr,translate(en,zh)));
  metaTranslations.forEach(({el,en,zh})=>el.content=translate(en,zh));
  document.querySelector('#lang-zh').setAttribute('aria-pressed',String(language==='zh'));
  document.querySelector('#lang-en').setAttribute('aria-pressed',String(language==='en'));
  updateMediaLabel();updateTraceLabel();updateCopyFeedback();
  steps.forEach(step=>displayStep(step,step.className));
  if(remember){
    try{localStorage.setItem('designerlyloop-language',language);}catch{}
    const url=new URL(location.href);
    url.searchParams.set('lang',language);
    history.replaceState(null,'',url);
  }
}
document.querySelector('#lang-zh').addEventListener('click',()=>applyLanguage('zh',true));
document.querySelector('#lang-en').addEventListener('click',()=>applyLanguage('en',true));
const queryLang=new URLSearchParams(location.search).get('lang');
applyLanguage(queryLang==='zh'||queryLang==='en'?queryLang:getSavedLanguage());
// Preserve the original motion preference and existing demo behavior.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setMedia(true);
