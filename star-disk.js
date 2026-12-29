(()=>{
 'use strict';
 const DEFAULTS={"luckNow":9,"luckTarget":9,"experience":0,"pointCount":10,"prepaid":0,"guaranteePaid":1,"experienceMode":1,"ordinaryStock":0,"greatStock":0,"primordialStock":0,"meteorPrice":null,"point1Current":0,"point1Target":8,"point1Dust":0,"point2Current":0,"point2Target":8,"point2Dust":0,"point3Current":0,"point3Target":4,"point3Dust":0,"point4Current":0,"point4Target":4,"point4Dust":0,"point5Current":0,"point5Target":4,"point5Dust":0,"point6Current":0,"point6Target":4,"point6Dust":0,"point7Current":0,"point7Target":4,"point7Dust":0,"point8Current":0,"point8Target":4,"point8Dust":0,"point9Current":0,"point9Target":4,"point9Dust":0,"point10Current":0,"point10Target":4,"point10Dust":0};
 const MODEL={"steps":[{"level":1,"chance":0.8,"cost":20,"dust":50},{"level":2,"chance":0.65,"cost":30,"dust":80},{"level":3,"chance":0.5,"cost":40,"dust":120},{"level":4,"chance":0.4,"cost":50,"dust":150},{"level":5,"chance":0.35,"cost":60,"dust":200},{"level":6,"chance":0.3,"cost":70,"dust":300},{"level":7,"chance":0.25,"cost":85,"dust":400},{"level":8,"chance":0.2,"cost":100,"dust":500},{"level":9,"chance":0.18,"cost":125,"dust":1000},{"level":10,"chance":0.15,"cost":150,"dust":1500},{"level":11,"chance":0.18,"cost":175,"dust":2000},{"level":12,"chance":0.1,"cost":200,"dust":3000},{"level":13,"chance":0.09,"cost":250,"dust":4000},{"level":14,"chance":0.08,"cost":300,"dust":6000},{"level":15,"chance":0.04,"cost":350,"dust":8000},{"level":16,"chance":0.06,"cost":400,"dust":10000},{"level":17,"chance":0.05,"cost":500,"dust":20000},{"level":18,"chance":0.04,"cost":600,"dust":30000},{"level":19,"chance":0.03,"cost":700,"dust":40000},{"level":20,"chance":0.02,"cost":800,"dust":50000}],"luckExp":[50,250,800,2000,5001,10341,38326,103670,247040,0],"limits":[0,0,0,0,0,4,8,12,16,20],"great":100,"primordial":10000};
 
 const nf=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}),nf2=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2});
 let ready=false,revision=0,dirty=false,saving=false,conflict=false,lastSaved='',saveTimer;
 function number(value){const n=Number(String(value??'').replace(/\s/g,'').replace(',','.'));return Number.isFinite(n)?Math.min(1e9,Math.max(0,Math.trunc(n))):0;}
 function nullable(value){if(value===null||String(value??'').trim()==='')return null;return number(value);}
 function normalize(value){const s={...DEFAULTS};if(value&&typeof value==='object')for(const key of Object.keys(DEFAULTS))if(key in value)s[key]=key==='meteorPrice'?nullable(value[key]):number(value[key]);return s;}
 function roundUp(value){return Math.max(0,Math.ceil(value-Number.EPSILON*8*Math.max(1,value)));}
 function thresholds(mode){const t=[0];for(let i=1;i<10;i++)t.push(mode===1?t[i-1]+MODEL.luckExp[i-1]:MODEL.luckExp[i-1]);return t;}
 function transition(level,dust,paid){
  const cfg=MODEL.steps[level-1],failures=Math.ceil(Math.max(0,cfg.dust-dust)/cfg.cost),attempts=failures+paid;
  return {level,chance:cfg.chance,cost:cfg.cost,dust,failures,attempts,min:attempts>0?cfg.cost:0,avg:attempts>0?cfg.cost*(-Math.expm1(attempts*Math.log1p(-cfg.chance)))/cfg.chance:0,max:cfg.cost*attempts};
 }
 function calculate(input){
  const s=normalize(input),errors=[];let structural=true;
  for(const [key,lo,hi,name] of [['luckNow',1,10,'Удача сейчас'],['luckTarget',1,10,'Нужная удача'],['pointCount',1,10,'Количество точек'],['guaranteePaid',0,1,'Оплата гаранта'],['experienceMode',1,2,'Таблица опыта']])if(s[key]<lo||s[key]>hi){errors.push(name+': недопустимое значение.');structural=false;}
  if(!structural)return {valid:false,errors,rows:[],scenarios:null};
  const t=thresholds(s.experienceMode),capNow=MODEL.limits[s.luckNow-1],capTarget=MODEL.limits[s.luckTarget-1];
  const nextExperience=s.luckNow===10?0:t[s.luckNow]-t[s.luckNow-1];
  if(s.luckTarget<s.luckNow)errors.push('Нужная удача не может быть ниже текущей.');
  if(s.luckNow===10?s.experience!==0:s.experience>=nextExperience)errors.push(s.luckNow===10?'На удаче 10 опыт внутри уровня должен быть 0.':'Опыт внутри уровня должен быть меньше '+nf.format(nextExperience)+'.');
  if(s.prepaid>99999)errors.push('Уже внесённый свет: максимум 99 999.');
  const luckCost=Math.max(0,t[s.luckTarget-1]-t[s.luckNow-1]-s.experience);
  const sums={min:0,avg:0,max:0};
  const rows=Array.from({length:10},(_,index)=>{
   const i=index+1,current=s['point'+i+'Current'],target=s['point'+i+'Target'],dust=s['point'+i+'Dust'],active=i<=s.pointCount;
   const next=MODEL.steps[Math.min(20,current+1)-1],rowErrors=[];
   if(!active)return {i,active:false,current,target,dust,valid:true,status:'Не учитывается',min:0,avg:0,max:0,transitions:[]};
   if(current>20||target>20||target<current)rowErrors.push('проверьте текущую и нужную заточку');
   if(current>capNow)rowErrors.push('текущая заточка выше лимита удачи');
   if(target>capTarget)rowErrors.push('цель выше лимита +'+capTarget);
   if(!next||dust>next.dust)rowErrors.push('пыль выше порога ближайшего перехода');
   if(rowErrors.length){errors.push('Точка '+i+': '+rowErrors.join('; ')+'.');return {i,active,current,target,dust,valid:false,status:rowErrors.join('; '),min:null,avg:null,max:null,transitions:[]};}
   const steps=[];for(let level=current+1;level<=target;level++)steps.push(transition(level,level===current+1?dust:0,s.guaranteePaid));
   const row={i,active,current,target,dust,valid:true,status:current===target?'Готово':'В плане',min:steps.reduce((a,x)=>a+x.min,0),avg:steps.reduce((a,x)=>a+x.avg,0),max:steps.reduce((a,x)=>a+x.max,0),transitions:steps};
   for(const key of Object.keys(sums))sums[key]+=row[key];return row;
  });
  const stock=s.ordinaryStock+MODEL.great*s.greatStock+MODEL.primordial*s.primordialStock;
  const scenarios=errors.length?null:Object.fromEntries(Object.entries(sums).map(([key,value])=>{
   const refine=roundUp(Math.max(0,value-s.prepaid)),total=refine+luckCost,remaining=Math.max(0,total-stock);
   return [key,{rawRefine:value,refine,luck:luckCost,total,stock,remaining,budget:s.meteorPrice===null?null:remaining*s.meteorPrice}];
  }));
  return {valid:errors.length===0,errors,rows,sums,scenarios,stock,capNow,capTarget,luckCost,nextExperience};
 }
 window.PWStarDisk={defaults:{...DEFAULTS},model:MODEL,normalize,transition,calculate};
 let state={...DEFAULTS};const controls=[...document.querySelectorAll('[data-star]')];
 function syncInputs(){for(const el of controls){const value=state[el.dataset.star];el.value=el.tagName==='SELECT'?String(value):value===null?'':nf.format(value);}}
 function readInputs(){for(const el of controls){const key=el.dataset.star;state[key]=key==='meteorPrice'?nullable(el.value):number(el.value);}state=normalize(state);}
 function esc(value){return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');}
 function row(label,value){return '<div class="sd-row"><span>'+label+'</span><strong>'+value+'</strong></div>';}
 function equivalent(n){const initial=Math.floor(n/MODEL.primordial),rest=n%MODEL.primordial,great=Math.floor(rest/MODEL.great),ordinary=rest%MODEL.great;return [initial?nf.format(initial)+' изнач.':'',great?nf.format(great)+' великих':'',ordinary?nf.format(ordinary)+' обычных':''].filter(Boolean).join(' + ')||'0';}
 function render(){
  const r=calculate(state),err=document.getElementById('starErrors');err.hidden=r.valid;err.innerHTML=r.errors.length?'<ul>'+r.errors.map(e=>'<li>'+esc(e)+'</li>').join('')+'</ul>':'';
  const progress=state.luckNow===10?100:Math.min(100,(state.experience/(r.nextExperience||1))*100);
  document.getElementById('starLuckSummary').innerHTML=row('Лимит заточки','+'+(r.capNow??'—')+' → +'+(r.capTarget??'—'))+'<div class="sd-progress" role="progressbar" aria-label="Опыт текущего уровня" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(progress)+'"><span style="width:'+progress+'%"></span></div>'+row('До следующей удачи',state.luckNow===10?'Максимум':nf.format(Math.max(0,(r.nextExperience||0)-state.experience)))+row('На рост до цели',r.luckCost===undefined?'—':nf.format(r.luckCost)+' метеоритов');
  document.getElementById('starLimit').textContent='Цель заточки — до +'+(r.capTarget??0);
  for(let i=1;i<=10;i++){
   const item=r.rows.find(x=>x.i===i),el=document.querySelector('[data-point="'+i+'"]');el.classList.toggle('sd-inactive',i>state.pointCount);
   for(const field of el.querySelectorAll('[data-star]'))field.disabled=i>state.pointCount;
   document.querySelector('[data-point-avg="'+i+'"]').textContent=item?.valid?nf2.format(item.avg):'—';document.querySelector('[data-point-max="'+i+'"]').textContent=item?.valid?nf.format(item.max):'—';
   const status=document.querySelector('[data-point-status="'+i+'"]');status.textContent=item?.status??'Проверьте настройки';status.style.color=item&&!item.valid?'#b3261e':'#8e8e93';
   const next=MODEL.steps[Math.min(20,state['point'+i+'Current']+1)-1];document.querySelector('[data-dust="'+i+'"]').style.width=next?Math.min(100,state['point'+i+'Dust']/next.dust*100)+'%':'0%';
  }
  for(const key of ['min','avg','max']){
   const s=r.scenarios?.[key];document.querySelector('[data-total="'+key+'"]').textContent=s?nf.format(s.total):'—';
   document.querySelector('[data-remaining="'+key+'"]').innerHTML=s?'Докупить: <strong>'+nf.format(s.remaining)+'</strong>'+(s.budget===null?'':'<br>'+nf.format(s.budget)+' юаней'):'Исправьте значения';
   document.querySelector('[data-equivalent="'+key+'"]').textContent=s?'Эквивалент: '+equivalent(s.remaining):'';
  }
  document.getElementById('starBreakdown').innerHTML=r.valid?row('Заточка до вычета остатков, в среднем',nf2.format(r.sums.avg))+row('Уже внесённый свет',nf.format(state.prepaid))+row('На заточку после вычета',nf.format(r.scenarios.avg.refine))+row('На повышение удачи',nf.format(r.luckCost))+row('В сумке, в обычных метеоритах',nf.format(r.stock)):'<p class="sd-note">Расчёт появится после исправления значений.</p>';
 }
    function status(text,failed=false){const el=document.getElementById('starStatus');el.textContent=text;el.style.color=failed?'#d93025':'#8e8e93';}
    function request(action,body){return PWStore.request(action,body,DEFAULTS)}
 async function load(){
        if(saving)return;
        ready=false;document.getElementById('starApp').inert=true;
        status('Загрузка параметров из браузера…');
        try {
            const data=request('load');
            let initial=normalize(data.parameters);revision=data.revision;
            document.getElementById('starStatus').title=data.storage?'Копия '+data.storage:'';
            if(!data.initialized){
                state=initial;syncInputs();render();
                const saved=request('save',{revision,parameters:initial});revision=saved.revision;
            }
            state=initial;lastSaved=JSON.stringify(state);dirty=false;conflict=false;
            syncInputs();render();ready=true;document.getElementById('starApp').inert=false;
            document.getElementById('starRetry').hidden=true;
            status('Параметры сохранены в этом браузере');
        }catch(e){status('Не удалось загрузить параметры: '+e.message,true);const b=document.getElementById('starRetry');b.hidden=false;b.textContent='Повторить загрузку';}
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
            status(dirty?'Сохранение…':'Параметры сохранены в этом браузере');document.getElementById('starRetry').hidden=true;
        }catch(e){
            dirty=true;conflict=Boolean(e.conflict);status(e.message+' Изменения не сохранены.',true);
            const b=document.getElementById('starRetry');b.hidden=false;b.textContent=conflict?'Загрузить из браузера':'Повторить сохранение';
        }finally{saving=false;}
        if(success && dirty)flush();
    }
    document.getElementById('starRetry').addEventListener('click',()=>{
        if(!ready)return load();
        if(conflict){if(confirm('Загрузить параметры из браузера и отменить ваши несохранённые изменения?'))load();}
        else flush();
    });
    window.addEventListener('beforeunload',e=>{if(dirty||saving){e.preventDefault();e.returnValue='';}});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();});
    controls.forEach(el=>{
        el.addEventListener(el.tagName==='SELECT'?'change':'input',()=>{if(!ready)return;readInputs();if(el.dataset.star==='luckNow'&&state.luckTarget<state.luckNow){state.luckTarget=state.luckNow;document.querySelector('[data-star="luckTarget"]').value=String(state.luckTarget);}render();save();});
        if(el.tagName==='INPUT'&&el.type!=='checkbox'&&el.type!=='radio')el.addEventListener('blur',()=>{const v=state[el.dataset.star];el.value=v===null?'':nf.format(v);});
    });
    document.getElementById('starReset').addEventListener('click',()=>{if(!ready||!confirm('Сбросить параметры калькулятора звёздной удачи?'))return;state={...DEFAULTS};syncInputs();render();save();});

    document.getElementById('starApply').addEventListener('click',()=>{if(!ready)return;const target=number(document.getElementById('starBulk').value);for(let i=1;i<=state.pointCount;i++)state['point'+i+'Target']=target;syncInputs();render();save();});
    syncInputs();render();load();
})();
