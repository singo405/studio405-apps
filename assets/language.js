// 各ページの対応言語は、そのページにある言語ボタン（data-set-language）で決まる。
// ページに無い言語が指定されたら英語で表示する。
const supportedLanguages=[...document.querySelectorAll('[data-set-language]')].map(b=>b.dataset.setLanguage);
function pageLanguage(lang){return supportedLanguages.includes(lang)?lang:'en'}
function setLanguage(lang){
 lang=pageLanguage(lang);
 const key=lang.toLowerCase();
 document.documentElement.lang=lang;document.documentElement.dataset.language=lang;
 document.querySelectorAll('[data-set-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.setLanguage===lang)));
 document.querySelectorAll('[data-language-link]').forEach(a=>{const u=new URL(a.href);u.searchParams.set('lang',lang);a.href=u.href});
 document.querySelectorAll('.localized-image').forEach(img=>{img.src=img.getAttribute('data-'+key)||img.dataset.en;img.alt=img.getAttribute('data-alt-'+key)||img.dataset.altEn});
 const v=document.querySelector('video');if(v){const src=v.dataset[lang==='ja'?'videoJa':'videoEn'];if(v.getAttribute('src')!==src){v.pause();v.src=src;v.poster=v.dataset[lang==='ja'?'posterJa':'posterEn'];v.load()}}
 document.title=document.body.dataset.pageTitleJa?(document.body.dataset[lang==='ja'?'pageTitleJa':'pageTitleEn']+' | STUDiO405'):document.body.dataset.productName?document.body.dataset.productName+' | STUDiO405':document.body.dataset.product==='remaining'?(lang==='ja'?'Remaining — 目標まであとどれくらい？ | STUDiO405':'Remaining — How much is left? | STUDiO405'):(lang==='ja'?'STUDiO405 — 毎日にちょうどいいアプリ':'STUDiO405 — Apps for everyday life');
}
function browserLanguage(){
 const p=(navigator.languages?.[0]||navigator.language||'en').toLowerCase();
 if(p.startsWith('ja'))return 'ja';
 if(p.startsWith('ko'))return 'ko';
 if(/^zh-(tw|hk|mo|hant)/.test(p))return 'zh-Hant';
 if(p.startsWith('es'))return 'es-MX';
 return 'en';
}
setLanguage(new URLSearchParams(location.search).get('lang')||browserLanguage());
document.querySelectorAll('[data-set-language]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.setLanguage)));
