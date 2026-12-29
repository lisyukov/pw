(()=>{
'use strict';
const $=id=>document.getElementById(id);
const types=[['Изумрудная',52185,'#008763'],['Рубиновая',52205,'#be3446'],['Сапфировая',52195,'#325ac6'],['Серебряная',52215,'#596b84'],['Золотая',52175,'#ac6905']];
const costs=[0,3,3,6,4,4,6,5,5,5,5,5];
const odds=[
 [50],[16.67,50],[5,10,20],[2.08,4.17,8.34,33.34],
 [1.04,2.08,4.17,8.34,33.34],[.5,1,2,4,8,20],
 [.26,.52,1.04,2.08,4.17,8.33,25],
 [.13,.26,.52,1.04,2.08,4.17,8.33,25],
 [.07,.13,.26,.52,1.04,2.08,4.17,8.33,25]
];
const fmt=n=>n.toLocaleString('ru-RU');
const store=window.PWStore,key=store.key+':planner';
function read(k){try{return JSON.parse(store.get(k))||{}}catch{return {}}}
const state=read(key),legacy=read(store.key);
const number=(n,max,fallback=0)=>Number.isInteger(+n)&&+n>=0&&+n<=max?+n:fallback;
let color=number(state.color,4),target=Math.max(2,number(state.target,12,10));
let qty=number(state.qty,9999)||1;
const stock=types.map((_,c)=>Array.from({length:12},(_,l)=>
 number(state.stock?.[c]?.[l]??(l>0&&l<=9?legacy[c*9+l-1]:0),999999999)));
const save=()=>store.put(key,JSON.stringify({color,target,qty,stock}));
const icon=(l,c=color)=>{
 const [,base,tint]=types[c];
 return '<span class="gem" style="--tint:'+tint+'">'+l+'<img alt="" referrerpolicy="no-referrer" src="https://s3.regru.cloud/static.pwdatabase.ru/icons/items/'+(base+Math.min(l,10)-1)+'.png"></span>';
};
$('planner').addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true);
$('qty').value=qty;
$('colors').innerHTML=types.map(([name],c)=>'<button data-c="'+c+'">'+icon(1,c)+name+'</button>').join('');
$('levels').innerHTML=Array.from({length:11},(_,i)=>'<button data-l="'+(i+2)+'"></button>').join('');
function render(){
 for(const b of $('colors').children)b.setAttribute('aria-pressed',+b.dataset.c===color);
 for(const b of $('levels').children){
  const l=+b.dataset.l;
  b.setAttribute('aria-pressed',l===target);
  b.innerHTML=icon(l)+l+' ур.';
 }
 let rows='',inputs='';
 for(let l=target-1;l>0;l--){
  rows+='<tr><td>'+icon(l)+l+' ур.</td><td></td></tr>';
  inputs+='<tr><td>'+l+' ур.</td><td><input aria-label="В наличии, уровень '+l+'" data-level="'+l+'" type="number" inputmode="numeric" min="0" max="999999999" placeholder="0" value="'+(stock[color][l]||'')+'"></td><td></td></tr>';
 }
 $('stock').innerHTML=inputs;
 $('options').innerHTML=rows;
 calculate();
}
function calculate(){
 const valid=$('qty').validity.valid;
 const ok=valid&&!$('stock').querySelector(':invalid');
 let total=qty,need=qty;
 for(let l=target-1;l>0;l--){
  total*=costs[l];
  need=Math.max(0,need*costs[l]-stock[color][l]);
  $('options').rows[target-l-1].cells[1].textContent=valid?fmt(total):'—';
  $('stock').rows[target-l-1].cells[2].textContent=ok?fmt(need):'—';
 }
 // Учтём и полные комплекты из младших рун, оставшиеся после вычета запасов.
 const unit=target>4?4:1;
 const perUnit=costs.slice(1,unit).reduce((a,b)=>a*b,1);
 const remaining=Math.ceil(need/perUnit);
 const k=costs[target-1];
 $('result').innerHTML=!valid?'Укажи целое количество от 1 до 9 999.':!ok?'Запасы должны быть целыми числами от 0 до 999 999 999.':
 '<div>'+icon(target)+'<div><b>'+types[color][0]+' руна '+target+' ур. × '+fmt(qty)+'</b><br>На каждую — 1 основная + '+(k-1)+' на улучшение</div></div>'+
 '<div><div>С нуля, '+(target-1)+' ур.<br><b>'+fmt(qty*k)+' шт.</b></div></div>'+
 '<div><div>Осталось собрать<br><b>'+(remaining?fmt(remaining)+' шт. '+unit+'-го ур.':'Запасов хватает')+'</b></div></div>';
}
$('colors').onclick=e=>{const b=e.target.closest('button');if(b){color=+b.dataset.c;render();save()}};
$('levels').onclick=e=>{const b=e.target.closest('button');if(b){target=+b.dataset.l;render();save()}};
$('planner').oninput=e=>{
 const f=e.target;
 if(f.validity.valid){
  if(f.id==='qty')qty=+f.value;
  else stock[color][+f.dataset.level]=+f.value;
  save();
 }
 calculate();
};
$('reset').onclick=()=>{
 if(!confirm('Обнулить запасы всех уровней выбранного цвета?'))return;
 stock[color].fill(0);render();save();
};
$('odds').innerHTML='<thead><tr><th>Переход</th>'+odds.map((_,i)=>'<th>'+(i+1)+' ур.</th>').join('')+'</tr></thead><tbody>'+
 odds.map((row,i)=>'<tr><td>'+(i+1)+' → '+(i+2)+'</td>'+odds.map((_,j)=>'<td>'+(j<=i?fmt(row[j])+'%':'—')+'</td>').join('')+'</tr>').join('')+'</tbody>';
render();
})();
