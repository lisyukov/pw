(()=>{
'use strict';
const pages={
 calc:['Калькуляторы',['terrace-armor','Броня Террасы снов','Ресурсы, закалка перьев и срок фарма'],['kings-weapon','Заоблачные короли','Материалы и стоимость грейдов оружия'],['night-weapon','Оружие вечной ночи','Запасы, расходы и время до цели'],['star-disk','Звёздная удача','Расход метеоритов для звёздного диска'],['stones','Камни','Стоимость поглощения и эффективность'],['runes','Руны','Улучшение до 12-го уровня с учётом запасов'],['or_calc','Фарм ОР с подпиской','Средняя стоимость добычи за период']],
 guides:['Гайды',['moyan','Гора Моян','Механики и прохождение четырёх боссов'],['vostok4','Восток‑4','Отблески и сундуки с отметками на маршруте']],
 tools:['Инструменты',['swap','Сборка и свап','Материалы, снаряжение и курсы валют'],['scripts','Библиотека скриптов','Код и файлы для ручной установки']]
};
const current=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
const prefix='pw:'+new URL('.',location.href).pathname+':';

const sections=Object.entries(pages);
const nav=document.createElement('div');nav.className='portal';
const links=[['','Главная'],...sections.map(([key,[label]])=>[key,label])];
nav.innerHTML='<div><a class="word" href="index.html"><img src="assets/perfect-world-logo.png" alt="Perfect World"></a><div><strong>Инструменты персонажа</strong><nav aria-label="Разделы сайта">'+links.map(([key,label])=>'<a data-group="'+key+'" href="'+('index.html'+(key?'#'+key:''))+'">'+label+'</a>').join('')+'</nav></div></div>';
document.body.prepend(nav);
const home=document.getElementById('portalHome');
const symbols={
 'terrace-armor':'M12 2 3 6v6q0 6 9 10 9-4 9-10V6Z M12 6v12 M7 10h10',
 'kings-weapon':'M3 21l5-5m-4-3 7 7M7 16 17 4l4-1-1 5L9 18M6 4l4 4m5 7 6 6m-8-2 6-6',
 'night-weapon':'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11ZM17 3v6m-3-3h6',
 'star-disk':'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 stones:'M2 9l5-6h10l5 6-10 12Z M2 9h20M12 21 8 9l4-6 4 6-4 12',
 runes:'M12 2 3 7v10l9 5 9-5V7Z M12 18V6l5 4-5 3-5-4',
 or_calc:'M3 3v18h18M8 16v-5m5 5V6m5 10V9',
 moyan:'M2 20 10 4l5 10 3-5 5 11Z M7 10l3 2 3-2',
 vostok4:'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13ZM9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 swap:'M3 7h17l-4-4M21 17H4l4 4',scripts:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',

};
if(home)home.innerHTML=sections.map(([key,[label,...list]])=>'<section id="'+key+'"><h2>'+label+'</h2><div class="catalog">'+list.map(([id,title,desc])=>'<a href="'+id+'.html"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[id]+'"/></svg><div><strong>'+title+'</strong><span>'+desc+'</span></div></a>').join('')+'</div></section>').join('');
const search=document.getElementById('pwSearch');
function selectGroup(){
 const active=home?(Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):''):sections.find(([,g])=>g.slice(1).some(x=>x[0]===current))?.[0];
 for(const a of nav.querySelectorAll('[data-group]')){
 if(a.dataset.group===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 }
 if(!home)return;
 const norm=t=>t.toLowerCase().replaceAll('ё','е').trim();
 const term=norm(search.value);
 document.querySelector('.catalog-head h1').textContent=active?pages[active][0]:'Все разделы';
 for(const section of home.children){
 section.querySelector('h2').hidden=!!active;
 for(const a of section.querySelectorAll('a'))a.hidden=!norm([...a.querySelectorAll('strong,span')].map(x=>x.textContent).join(' ')).includes(term);
 section.hidden=!!(active&&active!==section.dataset.group)||!section.querySelector('a:not([hidden])');
 }
 document.getElementById('noMatch').hidden=!!home.querySelector('section:not([hidden])');
}
if(home){
 search.addEventListener('input',selectGroup);
 addEventListener('hashchange',()=>{search.value='';selectGroup();window.scrollTo({top:0,behavior:'instant'})});
 for(const section of home.children){section.dataset.group=section.id;section.removeAttribute('id')}
}
selectGroup();
// Warm up calculator documents and dependencies using the normal HTTP cache.
const calculatorPages=new Set([...pages.calc.slice(1).map(p=>p[0]),'swap']);
const siteRoot=new URL('.',location.href);
const warmPrefix=prefix+'prefetch:';
const warmJobs=new Map(),warmFiles=new Map();
const usedResources=new Set([...document.querySelectorAll('script[src],link[rel="stylesheet"][href]')].map(el=>el.src||el.href));
const saveData=()=>{const c=navigator.connection;return c?.saveData||/^(slow-)?2g$/.test(c?.effectiveType||'')};
function localURL(value,base=siteRoot){
 try{
  const u=new URL(value,base);
  if(u.origin===siteRoot.origin&&u.pathname.startsWith(siteRoot.pathname))return u.href;
 }catch{}
 return null;
}
function warmFile(url){
 if(!url||usedResources.has(url))return Promise.resolve(true);
 if(!warmFiles.has(url)){
  warmFiles.set(url,fetch(url,{credentials:'same-origin',cache:'default',priority:'low'})
   .then(async r=>{if(!r.ok)return false;await r.arrayBuffer();return true})
   .catch(()=>false));
 }
 return warmFiles.get(url);
}
function lastWarm(id){
 try{return Number(sessionStorage.getItem(warmPrefix+id))||0}catch{return 0}
}
function warmPage(id){
 if(!calculatorPages.has(id)||id===current||Date.now()-lastWarm(id)<5*60*1000)return Promise.resolve([]);
 if(warmJobs.has(id))return warmJobs.get(id);
 const url=localURL(id+'.html');
 const job=(async()=>{
  try{
   const r=await fetch(url,{credentials:'same-origin',cache:'default',priority:'low'});
   if(!r.ok)return [];
   // Template markup is inert: no scripts execute and images do not load here.
   const template=document.createElement('template');
   template.innerHTML=await r.text();
   const files=[...template.content.querySelectorAll('script[src],link[rel="stylesheet"][href]')].map(el=>localURL(el.getAttribute('src')||el.getAttribute('href'),url)).filter(Boolean);
   const completed=await Promise.all(files.map(warmFile));
   if(completed.every(Boolean))try{sessionStorage.setItem(warmPrefix+id,String(Date.now()))}catch{}
   const images=[...template.content.querySelectorAll('img[src]')].map(el=>localURL(el.getAttribute('src'),url)).filter(Boolean);
   // These two calculators build their item icons from local data after parsing.
   const dynamicIcons=id==='runes'?Array.from({length:50},(_,i)=>52175+i):id==='or_calc'?[47494,75379,79068,54335]:[];
   return images.concat(dynamicIcons.map(n=>localURL('assets/icons/'+n+'.png')));
  }catch{return []}
 })();
 warmJobs.set(id,job);
 return job;
}
const idle=fn=>typeof requestIdleCallback==='function'?requestIdleCallback(fn,{timeout:1500}):setTimeout(fn,300);
let warming=false;
async function warmCalculators(){
 if(warming||saveData()||document.hidden)return;
 warming=true;
 const queue=[...calculatorPages].filter(id=>id!==current);
 const images=new Set();
 // Two documents at a time; critical CSS and JS before image requests.
 await Promise.all(Array.from({length:2},async()=>{
  while(queue.length&&!document.hidden&&!saveData()){
   for(const url of await warmPage(queue.shift()))images.add(url);
  }
 }));
 // Images are non-blocking and come last.
 const remaining=[...images];
 await Promise.all(Array.from({length:3},async()=>{
  while(remaining.length&&!document.hidden&&!saveData())await warmFile(remaining.shift());
 }));
 warming=false;
}
if(home){
 // Start warming the chosen calculator as soon as the user points or tabs to it.
 const intent=e=>{
  const a=e.target.closest?.('a[href]');if(!a||saveData())return;
  const id=new URL(a.href).pathname.split('/').pop().replace(/\.html$/,'');
  if(calculatorPages.has(id))void warmPage(id);
 };
 home.addEventListener('pointerover',intent);
 home.addEventListener('focusin',intent);
 home.addEventListener('pointerdown',intent);
}
window.addEventListener('load',()=>idle(warmCalculators),{once:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)idle(warmCalculators)});

const storageKey=prefix+current;
let memory={};
function warning(){
 if(document.getElementById('storageWarning'))return;
 const w=document.createElement('div');w.id='storageWarning';w.textContent='Хранилище недоступно. После закрытия страницы изменения могут потеряться.';nav.after(w);
}
function get(key){if(Object.hasOwn(memory,key))return memory[key];try{return localStorage.getItem(key)}catch{warning();return memory[key]||null}}
function put(key,value){try{localStorage.setItem(key,value);delete memory[key]}catch{warning();memory[key]=value}}
window.PWStore={key:storageKey,get,put,
 request(action,body,defaults){
 const previous=JSON.parse(get(storageKey)||'null');
 if(action!=='save')return previous||(action==='state'?{...defaults,revision:0}:{parameters:defaults,initialized:true,revision:0});
 if((previous?.revision||0)!==body.revision)throw Object.assign(Error('В другой вкладке есть изменения. Обновите страницу.'),{conflict:true});
 const next={...body,initialized:true,revision:body.revision+1};
 put(storageKey,JSON.stringify(next));return next;
 }};
document.addEventListener('DOMContentLoaded',()=>{
 if(current==='stones'){
 // Preserve the original storage order even though settings now precede the table.
 const fields=[...document.querySelectorAll('.calc-table input,.calc-table select'),...document.querySelectorAll('.calculation-settings input,.calculation-settings select')];
 let values=[];try{const saved=JSON.parse(get(storageKey));if(Array.isArray(saved))values=saved}catch{warning()}
 fields.forEach((f,i)=>{if(!f.readOnly&&values[i]!=null)f.value=values[i]});
 document.querySelectorAll('.quantity-input').forEach(el=>calculateRow(el.dataset.index));
 document.querySelectorAll('.price-input').forEach(el=>updateEfficiency(Number(el.dataset.index),parseNumber(el.value)));
 calculateNeededAbs();

 const save=()=>put(storageKey,JSON.stringify(fields.map(f=>f.value)));
 for(const f of fields)for(const e of ['input','change'])f.addEventListener(e,save);
 }
});
})();
