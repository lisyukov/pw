(()=>{
 'use strict';
 const DEFAULTS={"current":0,"target":1,"pieceChest":true,"pieceArms":false,"pieceLegs":false,"pieceBoots":false,"modeHard":false,"modeLegend":true,"daily":true,"doubleHard":true,"doubleLegend":true,"twins":0,"subscription":true,"silver":0,"coins":0,"charms":0,"charmPrice":9500000,"grade1Silver":null,"grade2Silver":null,"goldPrice":2000000,"donation":0,"featherHardStock":0,"mirrorStock":0,"mirrorPrice":null,"sealStock":0,"sealPrice":null,"phoenixStock":0,"phoenixPrice":null,"boneStock":0,"bonePrice":null,"indifferenceStock":0,"indifferencePrice":null,"jadeStock":0,"jadePrice":null,"waterStock":0,"waterPrice":null,"flameStock":0,"flamePrice":null,"dustStock":0,"dustPrice":null,"featherStock":0,"featherPrice":null};
 const RESOURCES=[{"key":"mirror","name":"Зеркало десяти сторон","hardName":null,"craftable":false,"requirements":[7200,10800],"ids":{"raw":75900,"bound":75901},"rates":{"hard":{"raw":0.5,"bound":1,"bonus":18,"bonusCount":18,"bonusChance":1,"hardened":0},"legend":{"raw":0.5,"bound":1,"bonus":27,"bonusCount":27,"bonusChance":1,"hardened":0}}},{"key":"seal","name":"Печать Цинцю","hardName":null,"craftable":false,"requirements":[7200,10800],"ids":{"raw":75902,"bound":75903},"rates":{"hard":{"raw":0.5,"bound":1,"bonus":18,"bonusCount":18,"bonusChance":1,"hardened":0},"legend":{"raw":0.5,"bound":1,"bonus":27,"bonusCount":27,"bonusChance":1,"hardened":0}}},{"key":"phoenix","name":"Перо короля фениксов","hardName":null,"craftable":false,"requirements":[7200,10800],"ids":{"raw":75904,"bound":75905},"rates":{"hard":{"raw":0.5,"bound":1,"bonus":18,"bonusCount":18,"bonusChance":1,"hardened":0},"legend":{"raw":0.5,"bound":1,"bonus":27,"bonusCount":27,"bonusChance":1,"hardened":0}}},{"key":"bone","name":"Кость летучей змеи","hardName":null,"craftable":false,"requirements":[7200,10800],"ids":{"raw":75906,"bound":75907},"rates":{"hard":{"raw":0.5,"bound":1,"bonus":18,"bonusCount":18,"bonusChance":1,"hardened":0},"legend":{"raw":0.5,"bound":1,"bonus":27,"bonusCount":27,"bonusChance":1,"hardened":0}}},{"key":"indifference","name":"Печать равнодушия","hardName":null,"craftable":false,"requirements":[7200,10800],"ids":{"raw":75908,"bound":75909},"rates":{"hard":{"raw":0.5,"bound":1,"bonus":18,"bonusCount":18,"bonusChance":1,"hardened":0},"legend":{"raw":0.5,"bound":1,"bonus":27,"bonusCount":27,"bonusChance":1,"hardened":0}}},{"key":"jade","name":"Нефрит \u0027Грезы лисицы\u0027","hardName":null,"craftable":false,"requirements":[720,1080],"ids":{"raw":75910,"bound":75911},"rates":{"hard":{"raw":0.05,"bound":0.05,"bonus":1.8,"bonusCount":2,"bonusChance":0.9,"hardened":0},"legend":{"raw":0.05,"bound":0.05,"bonus":2.7,"bonusCount":3,"bonusChance":0.9,"hardened":0}}},{"key":"water","name":"Вода трех тысяч озер","hardName":null,"craftable":false,"requirements":[720,1080],"ids":{"raw":75912,"bound":75913},"rates":{"hard":{"raw":0.05,"bound":0.05,"bonus":1.8,"bonusCount":2,"bonusChance":0.9,"hardened":0},"legend":{"raw":0.05,"bound":0.05,"bonus":2.7,"bonusCount":3,"bonusChance":0.9,"hardened":0}}},{"key":"flame","name":"Пламя короля фениксов","hardName":null,"craftable":false,"requirements":[720,1080],"ids":{"raw":75914,"bound":75915},"rates":{"hard":{"raw":0.05,"bound":0.05,"bonus":1.8,"bonusCount":2,"bonusChance":0.9,"hardened":0},"legend":{"raw":0.05,"bound":0.05,"bonus":2.7,"bonusCount":3,"bonusChance":0.9,"hardened":0}}},{"key":"dust","name":"Прах времени","hardName":null,"craftable":false,"requirements":[720,1080],"ids":{"raw":75916,"bound":75917},"rates":{"hard":{"raw":0.05,"bound":0.05,"bonus":1.8,"bonusCount":2,"bonusChance":0.9,"hardened":0},"legend":{"raw":0.05,"bound":0.05,"bonus":2.7,"bonusCount":3,"bonusChance":0.9,"hardened":0}}},{"key":"feather","name":"Перья перерождений","hardName":"Закаленные перья перерождений","craftable":true,"requirements":[288,432],"ids":{"raw":75941,"bound":75940,"hard":75897,"hardBound":75898},"rates":{"hard":{"raw":0.2,"bound":0.1,"bonus":0.59,"bonusCount":1,"bonusChance":0.59,"hardened":0.001},"legend":{"raw":0.4,"bound":0.1,"bonus":0.9,"bonusCount":1,"bonusChance":0.9,"hardened":0.002}}}];
 
 const nf3=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:6});
 const nf=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}),nf2=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2});
 const PIECES=['pieceChest','pieceArms','pieceLegs','pieceBoots'];
 const SPECIAL={jade:'pieceChest',water:'pieceLegs',flame:'pieceBoots',dust:'pieceArms'};
 let ready=false,revision=0,dirty=false,saving=false,conflict=false,lastSaved='',saveTimer;
 function number(value){const n=Number(String(value??'').replace(/\s/g,'').replace(',','.'));return Number.isFinite(n)?Math.min(2e12,Math.max(0,Math.trunc(n))):0;}
 function nullable(value){if(value===null||String(value??'').trim()==='')return null;const n=Number(String(value).replace(/\s/g,'').replace(',','.'));return Number.isFinite(n)&&n>=0&&Number.isSafeInteger(n)?Math.min(2e12,n):null;}
 function normalize(input){
  const value=input&&typeof input==='object'?input:{},s={...DEFAULTS};
  for(const [key,initial] of Object.entries(DEFAULTS))if(key in value)s[key]=typeof initial==='boolean'?value[key]===true:(initial===null||key==='charmPrice'?nullable(value[key]):number(value[key]));
  if(![0,1,2].includes(s.current))s.current=0;if(![1,2].includes(s.target))s.target=1;if(![0,30,40].includes(s.donation))s.donation=0;
  return s;
 }
 function farmDays(missing,farm){
  if(missing===0)return 0;if(farm<=0)return null;
  const days=missing/farm,nearest=Math.round(days);
  return Math.abs(days-nearest)<=Number.EPSILON*8*Math.max(1,days)?nearest:Math.ceil(days);
 }
 function maxDays(resources,key){return resources.some(r=>r[key]===null)?null:Math.max(0,...resources.map(r=>r[key]));}
 function calculateGrade(input,target){
  const s=normalize(input),grade=target===undefined?s.target:target,complete=s.current>=grade;
  const pieceCount=PIECES.filter(key=>s[key]).length,missing=[];
  const modes=[...(s.modeHard?['hard']:[]),...(s.modeLegend?['legend']:[])];
  const questMode=s.modeLegend?'legend':s.modeHard?'hard':null;
  let purchaseKnown=0,gradeKnown=0;
  const resources=RESOURCES.map(config=>{
   const key=config.key,pieces=SPECIAL[key]?(s[SPECIAL[key]]?1:0):pieceCount;
   const divisor=SPECIAL[key]?1:4;
   const need=complete?0:config.requirements.slice(s.current,grade).reduce((a,b)=>a+b,0)/divisor*pieces;
   const rawStock=s[key+'Stock'],hardStock=config.craftable?s.featherHardStock:0;
   // Only finished feathers save a charm and the silver fee.
   const craftCount=config.craftable?Math.max(0,need-hardStock):0;
   const rawNeed=config.craftable?craftCount*5:need,rawMissing=Math.max(0,rawNeed-rawStock);
   const hardMissing=config.craftable?Math.ceil(rawMissing/5):0;
   let mainFarm=0,twinFarm=0,bonus=0;
   for(const mode of modes){
    const r=config.rates[mode],boxes=s[mode==='hard'?'doubleHard':'doubleLegend']?2:1;
    const transferable=r.raw+(config.craftable?5:1)*r.hardened;
    const quest=questMode===mode?1/3:0;
    if(s.daily){mainFarm+=boxes*r.bound+(boxes+quest)*transferable;if(s.subscription)bonus+=boxes*r.bonus;}
    twinFarm+=s.twins*(boxes+quest)*transferable;
   }
   const farm=mainFarm+twinFarm,subscriptionFarm=farm+bonus;
   const days=farmDays(rawMissing,farm);
   const subscriptionDays=farmDays(rawMissing,subscriptionFarm);
   const purchaseCost=rawMissing===0?0:s[key+'Price']===null?null:rawMissing*s[key+'Price'];
   if(purchaseCost===null)missing.push('Цена: '+config.name);else purchaseKnown+=purchaseCost;
   return {key,name:config.name,craftable:config.craftable,pieces,need,rawNeed,rawStock,hardStock,craftCount,hardMissing,rawMissing,mainFarm,twinFarm,farm,bonus,subscriptionFarm,days,subscriptionDays,purchaseCost};
  });
  if(!complete&&pieceCount)for(let step=s.current+1;step<=grade;step++){
   const fee=s['grade'+step+'Silver'];if(fee===null)missing.push('Комиссия создания ТС'+step);else gradeKnown+=fee*pieceCount;
  }
  const feather=resources.find(r=>r.craftable),craftKnown=feather.craftCount*5000000;
  const hardUnitPrice=s.featherPrice===null||s.charmPrice===null?null:5*s.featherPrice+s.charmPrice;
  const charmsMissing=Math.max(0,feather.craftCount-s.charms);
  const charmCost=charmsMissing===0?0:s.charmPrice===null?null:charmsMissing*s.charmPrice;
  // Subtotal for display only. Each component is counted once in purchaseKnown.
  const hardValuation=feather.purchaseCost===null||charmCost===null?null:feather.purchaseCost+charmCost;
  if(charmCost===null)missing.push('Цена амулета');else purchaseKnown+=charmCost;
  const knownSilver=craftKnown+gradeKnown,silverMissingKnown=Math.max(0,knownSilver-s.silver);
  const knownTotal=Math.max(0,purchaseKnown+silverMissingKnown-s.coins),total=missing.length?null:knownTotal;
  const gold=total===null||s.goldPrice===0?null:Math.floor(total/s.goldPrice*1.02);
  const multiplier=s.donation?13.38/({30:17.384,40:18.922}[s.donation]):1,rub=gold===null?null:Math.floor(gold*13.38)*multiplier;
  const groups=[['gold','Фарм золотых ресурсов',resources.slice(0,5)],['orange','Фарм голдовых ресурсов',resources.slice(5,9)],['feather','Фарм перьев',resources.slice(9)]]
    .map(([key,name,items])=>({key,name,days:maxDays(items,'days'),subscriptionDays:maxDays(items,'subscriptionDays')}));
  const days=maxDays(resources,'days'),subscriptionDays=maxDays(resources,'subscriptionDays');
  return {grade,complete,pieceCount,modes,questMode,resources,groups,missing,hardUnitPrice,hardValuation,charmsMissing,charmCost,purchaseKnown,craftKnown,gradeKnown,knownSilver,silverMissingKnown,knownTotal,total,gold,rub,days,subscriptionDays,activeDays:s.subscription?subscriptionDays:days};
 }
 window.PWTerraceArmor={defaults:{...DEFAULTS},resources:RESOURCES,normalize,calculateGrade};
 let state={...DEFAULTS};const controls=[...document.querySelectorAll('[data-terrace]')];
 function syncInputs(){for(const el of controls){const v=state[el.dataset.terrace];if(el.type==='checkbox')el.checked=v;else el.value=el.tagName==='SELECT'?String(v):(v===null?'':nf.format(v));}}
 function readInputs(){for(const el of controls){const key=el.dataset.terrace;state[key]=el.type==='checkbox'?el.checked:(DEFAULTS[key]===null||key==='charmPrice'?nullable(el.value):number(el.value));}state=normalize(state);}
 function esc(value){return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');}
 function row(label,value){return '<div class="ts-summary"><span>'+label+'</span><strong>'+value+'</strong></div>';}
 function daysText(days){return days===null?'Нет фарма':nf.format(days)+' дн.';}
 function daysPair(days,sub){
  if(state.subscription)return '<span class="ts-farm-primary ts-farm-primary--subscription" aria-label="'+esc(daysText(sub))+' с подпиской">'+esc(daysText(sub))+'</span><span class="ts-farm-secondary">'+esc(daysText(days))+' без подписки</span>';
  return '<span class="ts-farm-primary">'+esc(daysText(days))+'</span>';
 }
 function tableDays(days,sub){
  if(state.subscription)return '<span class="ts-day-primary ts-day-primary--subscription" aria-label="'+esc(daysText(sub))+' с подпиской">'+esc(daysText(sub))+'</span><span class="ts-day-secondary">'+esc(daysText(days))+' без подписки</span>';
  return '<span class="ts-day-primary">'+esc(daysText(days))+'</span>';
 }
 function cost(value){return value===null?'Не задано':nf.format(value);}
 function cell(key,value,html=false){const el=document.querySelector('[data-cell="'+key+'"]');if(html)el.innerHTML=value;else el.textContent=value;}
 function render(){
  const r=calculateGrade(state),feather=r.resources.find(x=>x.craftable);
  const audit=document.getElementById('terraceDropAudit');
  audit.innerHTML=r.resources.filter(x=>x.pieces>0).map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+nf3.format(x.farm)+'</td><td>'+nf3.format(x.bonus)+'</td><td>'+nf3.format(x.subscriptionFarm)+'</td></tr>').join('');
  document.getElementById('terraceSelected').textContent='Выбрано '+r.pieceCount+' из 4'+(r.complete?' · Цель уже получена':'');
  document.getElementById('terraceEmpty').hidden=r.pieceCount!==0;
  for(const item of r.resources){
   const el=document.querySelector('[data-resource="'+item.key+'"]');el.hidden=item.pieces===0;
   cell(item.key+'Need',nf.format(item.rawNeed));cell(item.key+'Missing',nf.format(item.rawMissing));cell(item.key+'Cost',cost(item.purchaseCost));cell(item.key+'Days',tableDays(item.days,item.subscriptionDays),true);
  }
  for(const [i,visible] of [[0,r.pieceCount>0],[5,r.pieceCount>0],[9,r.pieceCount>0]])document.querySelector('[data-section="'+i+'"]').hidden=!visible;
  for(const el of document.querySelectorAll('[data-special]'))el.hidden=r.pieceCount===0;
  cell('hardNeed',nf.format(feather.need));cell('hardMissing',nf.format(feather.hardMissing));cell('hardPrice',cost(r.hardUnitPrice));cell('hardCost',cost(r.hardValuation));cell('hardDays',tableDays(feather.days,feather.subscriptionDays),true);
  cell('craftCount',nf.format(feather.craftCount));cell('charmsNeed',nf.format(feather.craftCount));cell('charmsMissing',nf.format(r.charmsMissing));cell('charmsCost',cost(r.charmCost));
  document.getElementById('terraceFarm').innerHTML=r.groups.map(g=>row(esc(g.name),daysPair(g.days,g.subscriptionDays))).join('')+row('Готовность всей цели',daysPair(r.days,r.subscriptionDays));
  let budget=row('Покупка ресурсов и амулетов',r.resources.some(x=>x.purchaseCost===null)||r.charmCost===null?'Не все цены заданы':cost(r.purchaseKnown)+' юаней')+row('Серебро на закалку',nf.format(r.craftKnown))+row('Серебро на создание',r.missing.some(x=>x.startsWith('Комиссия'))?'Укажите комиссии':nf.format(r.gradeKnown))+row('Не хватает серебра',nf.format(r.silverMissingKnown));
  budget+='<div class="ts-total">'+row('Осталось оплатить',r.total===null?'Расчёт неполный':cost(r.total)+' юаней')+'</div>';
  if(r.missing.length)budget+='<div class="ts-warning">Не задано: '+r.missing.map(esc).join('; ')+'.</div>';
  budget+='<hr class="ts-divider">'+row('Голд с надбавкой 2%',r.gold===null?'—':nf.format(r.gold))+row('Рубли с учётом акции',r.rub===null?'—':nf2.format(r.rub)+' ₽');
  document.getElementById('terraceBudget').innerHTML=budget;
 }
    function status(text,failed=false){const el=document.getElementById('terraceStatus');el.textContent=text;el.style.color=failed?'#d93025':'#8e8e93';}
    function request(action,body){return PWStore.request(action,body,DEFAULTS)}
 async function load(){
        if(saving)return;
        ready=false;document.getElementById('terraceApp').inert=true;
        status('Загрузка параметров из браузера…');
        try {
            const data=request('load');
            let initial=normalize(data.parameters);revision=data.revision;
            document.getElementById('terraceStatus').title=data.storage?'Копия '+data.storage:'';
            if(!data.initialized){
                state=initial;syncInputs();render();
                const saved=request('save',{revision,parameters:initial});revision=saved.revision;
            }
            state=initial;lastSaved=JSON.stringify(state);dirty=false;conflict=false;
            syncInputs();render();ready=true;document.getElementById('terraceApp').inert=false;
            document.getElementById('terraceRetry').hidden=true;
            status('Параметры сохранены в этом браузере');
        }catch(e){status('Не удалось загрузить параметры: '+e.message,true);const b=document.getElementById('terraceRetry');b.hidden=false;b.textContent='Повторить загрузку';}
    }
    function save(){
        if(!ready)return;
        dirty=JSON.stringify(state)!==lastSaved;
        if(!dirty)return;
        if(!conflict)status('Есть несохранённые изменения');
        clearTimeout(saveTimer);flush();
    }
    async function flush(){
        clearTimeout(saveTimer);
        if(!ready||saving||!dirty||conflict)return;
        saving=true;const snapshot=JSON.stringify(state);status('Сохранение…');
        let success=false;
        try {
            const data=request('save',{revision,parameters:JSON.parse(snapshot)});
            revision=data.revision;lastSaved=snapshot;dirty=JSON.stringify(state)!==snapshot;success=true;
            status(dirty?'Сохранение…':'Параметры сохранены в этом браузере');document.getElementById('terraceRetry').hidden=true;
        }catch(e){
            dirty=true;conflict=Boolean(e.conflict);status(e.message+' Изменения не сохранены.',true);
            const b=document.getElementById('terraceRetry');b.hidden=false;b.textContent=conflict?'Загрузить из браузера':'Повторить сохранение';
        }finally{saving=false;}
        if(success && dirty)flush();
    }
    document.getElementById('terraceRetry').addEventListener('click',()=>{
        if(!ready)return load();
        if(conflict){if(confirm('Загрузить параметры из браузера и отменить ваши несохранённые изменения?'))load();}
        else flush();
    });
    window.addEventListener('beforeunload',e=>{if(dirty||saving){e.preventDefault();e.returnValue='';}});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();});
    controls.forEach(el=>{
        el.addEventListener(el.type==='checkbox'||el.type==='radio'||el.tagName==='SELECT'?'change':'input',()=>{if(!ready)return;readInputs();render();save();});
        if(el.tagName==='INPUT'&&el.type!=='checkbox'&&el.type!=='radio')el.addEventListener('blur',()=>{const v=state[el.dataset.terrace];el.value=v===null?'':nf.format(v);});
    });
    document.getElementById('terraceReset').addEventListener('click',()=>{if(!ready||!confirm('Сбросить параметры калькулятора брони ТС?'))return;state={...DEFAULTS};syncInputs();render();save();});

    syncInputs();render();load();
})();
