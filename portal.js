(()=>{
'use strict';
const pages={
 calc:['Калькуляторы',['terrace-armor','Броня Террасы снов','Ресурсы, закалка перьев и срок фарма'],['kings-weapon','Заоблачные короли','Материалы и стоимость грейдов оружия'],['night-weapon','Оружие вечной ночи','Запасы, расходы и время до цели'],['star-disk','Звёздная удача','Расход метеоритов для звёздного диска'],['stones','Камни','Стоимость поглощения и эффективность'],['runes','Руны','Сколько рун нужно до 10-го уровня'],['or_calc','Фарм ОР с подпиской','Средняя стоимость добычи за период']],
 guides:['Гайды',['moyan','Гора Моян','Четыре босса и шпаргалка для ПЛ'],['vostok4','Восток‑4','Отблески и сундуки с отметками на маршруте']],
 tools:['Инструменты',['swap','Сборка и свап','Материалы, снаряжение и курсы валют'],['scripts','Библиотека скриптов','Код и файлы для ручной установки'],['settings','Мои данные','Резервная копия и перенос старых расчётов']]
};
const current=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
const prefix='pw:'+new URL('.',location.href).pathname+':';
const names=Object.values(pages).flatMap(g=>g.slice(1)).map(x=>x[0]).filter(x=>!['scripts','settings'].includes(x));
const sections=Object.entries(pages);
const nav=document.createElement('div');nav.className='portal';
const links=[['','Главная'],...sections.map(([key,[label]])=>[key,label]),['settings','Мои данные']];
nav.innerHTML='<div><a class="word" href="index.html"><img src="assets/perfect-world-logo.png" alt="Perfect World"></a><div><strong>Инструменты персонажа</strong><nav aria-label="Разделы сайта">'+links.map(([key,label])=>'<a data-group="'+key+'" href="'+(key==='settings'?'settings.html':'index.html'+(key?'#'+key:''))+'">'+label+'</a>').join('')+'</nav></div></div>';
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
 settings:'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0'
};
if(home)home.innerHTML=sections.map(([key,[label,...list]])=>'<section id="'+key+'"><h2>'+label+'</h2><div class="catalog">'+list.map(([id,title,desc])=>'<a href="'+id+'.html"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[id]+'"/></svg><div><strong>'+title+'</strong><span>'+desc+'</span></div></a>').join('')+'</div></section>').join('');
const search=document.getElementById('pwSearch');
function selectGroup(){
 const active=home?(Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):''):current==='settings'?'settings':sections.find(([,g])=>g.slice(1).some(x=>x[0]===current))?.[0];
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
 if(['stones','runes'].includes(current)){
 const fields=[...document.querySelectorAll('input,select')];
 let values=[];try{const saved=JSON.parse(get(storageKey));if(Array.isArray(saved))values=saved}catch{warning()}
 fields.forEach((f,i)=>{if(!f.readOnly&&values[i]!=null)f.value=values[i]});
 if(current==='stones'){
 document.querySelectorAll('.quantity-input').forEach(el=>calculateRow(el.dataset.index));
 document.querySelectorAll('.price-input').forEach(el=>updateEfficiency(Number(el.dataset.index),parseNumber(el.value)));
 calculateNeededAbs();
 }else calculateRunes();
 const save=()=>put(storageKey,JSON.stringify(fields.map(f=>f.value)));
 for(const f of fields)for(const e of ['input','change'])f.addEventListener(e,save);
 }
});
if(current!=='settings')return;
document.addEventListener('DOMContentLoaded',()=>{
const note=document.getElementById('notice');
const entries=()=>Object.fromEntries(names.filter(id=>get(prefix+id)!=null).map(id=>[id,JSON.parse(get(prefix+id))]));
note.textContent='Разделов с данными в этом браузере — '+Object.keys(entries()).length;
document.getElementById('download').onclick=()=>{
 const link=document.createElement('a');link.download='pw-backup.json';link.href=URL.createObjectURL(new Blob([JSON.stringify({format:'pw-local-1',data:entries()},null,2)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)
};
document.getElementById('restore').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
 const obj=JSON.parse(await file.text());let data={};
 if(obj.format==='pw-local-1')data=obj.data;
 else if(Array.isArray(obj.materials)&&Array.isArray(obj.swap))data.swap={materials:obj.materials,swap:obj.swap,rates:obj.rates};
 else{
 const p=obj.parameters;
 const id=p&&('pieceChest'in p?'terrace-armor':'luckNow'in p?'star-disk':'baseBound'in p?'night-weapon':'flameRaw'in p?'kings-weapon':null);
 if(!id)throw Error();data[id]={parameters:p};
 }
 const updates=[];
 for(const [id,value] of Object.entries(data)){
 if(!names.includes(id)||!value||typeof value!=='object')throw Error();
 const v=structuredClone(value);
 if(['stones','runes','moyan'].includes(id)){if(!Array.isArray(v)||v.some(x=>typeof x!=='string'))throw Error()}
 else if(id==='swap'){
 if(!Array.isArray(v.materials)||!Array.isArray(v.swap)||!v.rates||!['coinsPerGold','rubPerGold','rubPerMillionCoins'].every(k=>Number.isFinite(v.rates[k]))||[...v.materials,...v.swap].some(x=>!x||typeof x.name!=='string'))throw Error();
 }else if(['terrace-armor','star-disk','night-weapon','kings-weapon'].includes(id)){
 if(!v.parameters||typeof v.parameters!=='object'||Array.isArray(v.parameters)||!Object.values(v.parameters).every(x=>x===null||typeof x==='boolean'||Number.isFinite(x)))throw Error();
 }else if(Array.isArray(v))throw Error();
 if(v.parameters||id==='swap'){v.initialized=true;v.revision=Date.now()}
 updates.push([prefix+id,JSON.stringify(v)]);
 }
 if(!updates.length)throw Error();
 if(!confirm('Заменить данные разделов в этом браузере? '+Object.keys(data).join(', ')))return;
 const old=updates.map(([k])=>[k,localStorage.getItem(k)]);
 try{for(const [k,v] of updates)localStorage.setItem(k,v)}catch(err){for(const [k,v] of old)v===null?localStorage.removeItem(k):localStorage.setItem(k,v);throw err}
 note.textContent='Загружено разделов — '+updates.length+'. Обновите открытые вкладки калькуляторов.';
 }catch{note.textContent='Не удалось импортировать. Проверьте формат файла и свободное место в браузере.'}
 finally{e.target.value=''}
};
});
})();
