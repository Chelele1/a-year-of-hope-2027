(() => {
  "use strict";
  const data = window.PASSAGES;
  const KEY = 'year-of-hope-2027-state-v1';
  const START = Date.UTC(2027,0,4); const DAY = 86400000;
  const $ = id=>document.getElementById(id);
  const clamp = n=>Math.max(0,Math.min(51,n));
  function currentWeek(now=new Date()) {
    return clamp(Math.floor((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-START)/(7*DAY)));
  }
  function dateAt(i,offset=0) { return new Date(2027,0,4+i*7+offset); }
  const short = new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'});
  const full = new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric'});
  function range(i) { const a=dateAt(i), b=dateAt(i,6); return `${short.format(a)} – ${full.format(b)}`; }
  let saved={};
  try { saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{}; } catch(e){}
  let current=currentWeek();
  let selected=Number.isInteger(saved.selected)?clamp(saved.selected):current;
  if(saved.current!==current && (saved.selected===saved.current || !Number.isInteger(saved.selected))) selected=current;
  let read=new Set(Array.isArray(saved.read)?saved.read.filter(n=>Number.isInteger(n)&&n>=0&&n<52):[]);
  let view='reading';
  function save(){try{localStorage.setItem(KEY,JSON.stringify({selected,current,read:[...read]}))}catch(e){}}
  function showView(which) {
    view=which; $('reading').hidden=which!=='reading'; $('weeks').hidden=which!=='weeks';
    $('readTab').classList.toggle('active',which==='reading'); $('weeksTab').classList.toggle('active',which==='weeks');
    $('readTab').setAttribute('aria-selected',which==='reading'); $('weeksTab').setAttribute('aria-selected',which==='weeks');
    if(which==='weeks') renderList();
  }
  function renderList(){
    const list=$('weekList');list.replaceChildren();
    data.forEach((p,i)=>{
      const b=document.createElement('button');b.type='button';b.className='week-item'+(i===selected?' selected':'');
      const week=document.createElement('span');week.textContent='Week '+(i+1);
      const title=document.createElement('span');title.textContent=range(i);
      const detail=document.createElement('small');detail.textContent=p.reference;title.append(detail);
      const tag=document.createElement('span');tag.className='tag'+(i===current?' current':'');tag.textContent=(read.has(i)?'✓ Read':'')+(i===current?(read.has(i)?' · Current':'Current'):'');
      b.append(week,title,tag);b.addEventListener('click',()=>select(i));list.append(b);
    });
  }
  function art(page) {
    const a=$('art');a.replaceChildren();
    for(let i=1;i<=(page===3?2:1);i++){
      const img=document.createElement('img');img.src=`assets/flower-${page}-${i}.png`;img.alt='';img.className='p'+page;a.append(img);
    }
  }
  function render(){
    const p=data[selected];
    $('weekPicker').value=selected; $('weekLabel').textContent='Week '+(selected+1)+' of 52';
    $('weekStatus').textContent=selected===current?'Current week':'';
    $('dateLabel').textContent=range(selected); $('verse').textContent=p.verse; $('reference').textContent=p.reference;
    art(p.page); $('progressText').textContent=read.size+' of 52 read'; $('progress').value=read.size;
    $('mark').textContent=read.has(selected)?'✓ Read · tap to unmark':'Mark as read';
    $('mark').classList.toggle('read',read.has(selected));
    $('mark').setAttribute('aria-pressed',String(read.has(selected)));
    $('prev').disabled=selected===0; $('next').disabled=selected===51;
    if(view==='weeks')renderList();
    save();
  }
  function select(i){selected=clamp(i);showView('reading');render();window.scrollTo({top:0,behavior:'instant'});}
  data.forEach((p,i)=>{const opt=document.createElement('option');opt.value=i;opt.textContent='Week '+(i+1)+' · '+range(i);$('weekPicker').append(opt);});
  $('weekPicker').addEventListener('change',e=>select(Number(e.target.value)));
  $('readTab').addEventListener('click',()=>showView('reading'));
  $('weeksTab').addEventListener('click',()=>{showView('weeks');$('weekList').querySelector('.selected')?.scrollIntoView({block:'nearest'});});
  $('today').addEventListener('click',()=>select(currentWeek()));
  $('prev').addEventListener('click',()=>select(selected-1));$('next').addEventListener('click',()=>select(selected+1));
  $('mark').addEventListener('click',()=>{if(read.has(selected))read.delete(selected);else read.add(selected);render();});
  function checkWeek(){const next=currentWeek();if(next!==current){if(selected===current)selected=next;current=next;render();}}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkWeek();});
  window.addEventListener('focus',checkWeek);setInterval(checkWeek,60000);
  render();
  if('serviceWorker' in navigator)navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
})();
