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
nav.innerHTML='<div><a class="word" href="index.html"><img src="assets/perfect-world-logo.png" alt="Perfect World">Мир PW</a><nav>'+sections.map(([key,[label,...list]])=>'<a '+(list.some(x=>x[0]===current)?'class="selected"':'')+' href="index.html#'+key+'">'+label+'</a>').join('')+'</nav><a class="personal" href="settings.html">Мои данные</a></div>';
document.body.prepend(nav);
const home=document.getElementById('portalHome');
if(home)home.innerHTML=sections.map(([key,[label,...list]])=>'<section id="'+key+'"><h2>'+label+'</h2><div class="catalog">'+list.map(([id,title,desc])=>'<a href="'+id+'.html"><strong>'+title+'</strong><span>'+desc+'</span></a>').join('')+'</div></section>').join('');
const storageKey=prefix+current;
let memory={};
function warning(){
 if(document.getElementById('storageWarning'))return;
 const w=document.createElement('div');w.id='storageWarning';w.textContent='Хранилище недоступно. После закрытия страницы изменения могут потеряться.';nav.after(w);
}
function get(key){try{return localStorage.getItem(key)}catch{warning();return memory[key]||null}}
function put(key,value){try{localStorage.setItem(key,value)}catch{warning();memory[key]=value}}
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
 const values=JSON.parse(get(storageKey)||'[]');
 fields.forEach((f,i)=>{if(values[i]!=null){f.value=values[i];f.dispatchEvent(new Event(f.tagName==='SELECT'?'change':'input',{bubbles:true}))}});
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
