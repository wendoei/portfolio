// English on every default visit; Korean is an explicit URL selection.
window.PFLocale = (() => {
  const lang = new URL(location.href).searchParams.get('lang') === 'ko' ? 'ko' : 'en';
  document.documentElement.lang = lang;
  let pairs = [], lookup = new Map();
  const ready = fetch('content/locales.json', {cache:'no-cache'}).then(r=>{
    if (!r.ok) throw new Error('Translation data could not be loaded.');
    return r.json();
  }).then(data=>{
    pairs = data;
    for (const [en,ko] of pairs) { lookup.set(en,lang==='en'?en:ko);lookup.set(ko,lang==='en'?en:ko); }
  });
  const text = value => typeof value==='string' ? (lookup.get(value) ?? value) : value;
  const structural = new Set(['id','section','sectionPath','key','chapter','doc','cover','src','url','href','fp','appStore','github','email','phone','nameEn']);
  function data(value, key='') {
    if (structural.has(key)) return value;
    if (Array.isArray(value)) return value.map(v=>data(v));
    if (value && typeof value==='object') return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,data(v,k)]));
    return text(value);
  }
  function mount() {
    const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    const nodes=[];
    while(walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (node.parentElement?.closest('script,style,code,select')) continue;
      const original=node.textContent, trimmed=original.trim();
      let translated=text(trimmed);
      if(lang==='en') translated=translated.replace(/ · 기능 소개/g,' · FEATURES');
      if (translated!==trimmed) node.textContent=original.replace(trimmed,translated);
    }
    document.querySelectorAll('[aria-label],[alt]').forEach(el=>{
      for(const attr of ['aria-label','alt']) if(el.hasAttribute(attr)) el.setAttribute(attr,text(el.getAttribute(attr)));
    });
    // Keep explicit language selection when navigating between local pages.
    document.querySelectorAll('a[href]').forEach(a=>{
      const href=a.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      const target=new URL(href,location.href);
      if (target.origin===location.origin && /\.html$/.test(target.pathname)) {
        if(lang==='ko') target.searchParams.set('lang','ko');
        a.setAttribute('href', target.pathname+target.search+target.hash);
      }
    });
    document.title=text(document.title.replace(/김지혜/g,lang==='en'?'Jihye Kim':'김지혜')).replace('포트폴리오',lang==='en'?'Portfolio':'포트폴리오').replace('iOS 프로젝트',lang==='en'?'iOS project':'iOS 프로젝트');
    const bar=document.querySelector('.top-in');
    if(bar&&!bar.querySelector('.language-picker')) {
      const label=document.createElement('label');label.className='language-picker';
      label.innerHTML='<span class="pf-sr-only">Language / 언어</span><select aria-label="Language / 언어"><option value="en" lang="en">English</option><option value="ko" lang="ko">한국어</option></select>';
      const select=label.querySelector('select');select.value=lang;
      select.addEventListener('change',()=>{
        const url=new URL(location.href);
        if(select.value==='ko') url.searchParams.set('lang','ko');
        else url.searchParams.delete('lang');
        location.assign(url.href);
      });
      bar.append(label);
    }
  }
  return {lang,ready,text,data,mount};
})();
