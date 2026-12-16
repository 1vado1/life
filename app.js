const DAYS=[
{id:"ПН",name:"Понедельник",title:"Учёба · Верх тела",q:[["06:00","Подъём, вода","Ритуал",5],["06:10–06:40","Силовая тренировка — верх тела","Спорт",30],["06:40–07:10","Медитация","Выдержка",15],["07:10–07:25","Душ","Ритуал",5],["07:25–07:45","Завтрак","Ритуал",5],["07:45–08:00","Сборы","Ритуал",5],["08:00–08:20","Дорога на работу","Дорога",5],["08:20–18:00","Основная работа","Работа",30],["17:50–21:10","Дистанционная учёба","Учёба",40],["21:10–21:50","Семья и общение","Отношения",20],["21:50–22:00","Подготовка ко сну","Ритуал",10]]},
{id:"ВТ",name:"Вторник",title:"Заработок · Мобильность",q:[["06:00","Подъём","Ритуал",5],["06:10–06:40","Мобильность и растяжка","Спорт",15],["06:40–07:10","Медитация","Выдержка",15],["07:10–08:00","Душ, завтрак, сборы","Ритуал",10],["08:00–08:20","Дорога","Дорога",5],["08:20–18:00","Основная работа","Работа",30],["После работы","Такси — 3 часа, если хватает времени на сон","Заработок",40],["Вечером","Чтение и спокойное восстановление","Интеллект",15]]},
{id:"СР",name:"Среда",title:"Дом · Развитие",q:[["06:00","Подъём","Ритуал",5],["06:10–06:40","Ноги и корпус — силовая тренировка","Спорт",30],["06:40–07:10","Медитация","Выдержка",15],["07:10–08:00","Душ, завтрак, сборы","Ритуал",10],["08:00–08:20","Дорога","Дорога",5],["08:20–18:00","Основная работа","Работа",30],["18:20–19:00","Ужин","Ритуал",10],["19:00–19:15","Посуда и кошачьи лотки","Быт",15],["19:15–20:45","Полная уборка квартиры — 60–90 минут","Быт",30],["20:45–21:15","Чтение по психологии или финансам","Интеллект",15],["21:15–22:00","Отдых и подготовка ко сну","Восстановление",10]]},
{id:"ЧТ",name:"Четверг",title:"Учёба · Восстановление",q:[["06:00","Подъём","Ритуал",5],["06:10–06:40","Лёгкая активность или отдых","Восстановление",10],["06:40–07:10","Медитация","Выдержка",15],["07:10–08:00","Душ, завтрак, сборы","Ритуал",10],["08:00–08:20","Дорога","Дорога",5],["08:20–18:00","Основная работа","Работа",30],["17:50–21:10","Дистанционная учёба","Учёба",40],["21:10–22:00","Восстановление и подготовка ко сну","Восстановление",15]]},
{id:"ПТ",name:"Пятница",title:"Сила · Семья",q:[["06:00","Подъём","Ритуал",5],["06:10–06:40","Силовая тренировка — всё тело","Спорт",30],["06:40–07:10","Медитация","Выдержка",15],["07:10–08:00","Душ, завтрак, сборы","Ритуал",10],["08:00–08:20","Дорога","Дорога",5],["08:20–18:00","Основная работа","Работа",30],["Вечером","Время с будущей супругой","Отношения",40],["Перед сном","Спокойное завершение дня","Восстановление",10]]},
{id:"СБ",name:"Суббота",title:"Учёба · Прогулка",q:[["06:30","Подъём","Ритуал",5],["06:30–07:00","Завтрак и сборы","Ритуал",10],["07:00–08:30","Дорога и подготовка к занятиям","Дорога",5],["08:30–15:55","Учёба","Учёба",40],["После занятий","Прогулка и лёгкая активность","Спорт",15],["После занятий","Отдых и совместное время","Отношения",30],["По договорённости","Такси — только если хватает сил и времени","Заработок",20]]},
{id:"ВС",name:"Воскресенье",title:"Гибкий день · Подготовка недели",q:[["Утро","Подъём без перегрузки","Восстановление",10],["Утро","Лёгкая тренировка или прогулка","Спорт",15],["Днём","Такси — один блок на 3 часа","Заработок",40],["После такси","Подготовка еды на несколько дней","Быт",20],["Днём или вечером","Время с супругой","Отношения",30],["Вечером","Планирование следующей недели","Интеллект",20],["Перед сном","Подготовка к понедельнику","Ритуал",10]]}
];
const HABITS=[["Спорт или восстановление","10 XP"],["Медитация 30 минут","10 XP"],["Чтение 30 минут","10 XP"],["Помыл посуду","5 XP"],["Почистил кошачьи лотки","5 XP"],["Навёл порядок","5 XP"],["Провёл время с супругой","10 XP"],["Подготовился к завтра","5 XP"]];
const ATTR=[["Сила","dumbbell","Спорт и мышечная масса"],["Интеллект","brain","Психология, мышление, учёба"],["Выдержка","shield","Медитация и дисциплина"],["Финансы","wallet","Свадьба и кредиты"],["Отношения","heart","Время с будущей супругой"],["Быт","house","Чистота и порядок"]];
const KEY="life-rpg-save-v1";
let state={day:"ПН",done:{},fund:0,shifts:0,shiftMonth:new Date().toISOString().slice(0,7),tab:"map"};
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||"{}");state={...state,...s,done:s.done||{}}}catch{}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
function key(k){return `${state.day}:${k}`}
function completed(k){return !!state.done[key(k)]}
function toggle(k){state.done[key(k)]=!completed(k);save()}
function allDone(){return Object.values(state.done).filter(Boolean).length}
function totalXP(){let n=0;DAYS.forEach(d=>d.q.forEach((q,i)=>{if(state.done[`${d.id}:q${i}`])n+=q[3]}));HABITS.forEach((h,i)=>DAYS.forEach(d=>{if(state.done[`${d.id}:h${i}`])n+=parseInt(h[1])}));return n}
function fmt(n){return Math.round(n).toLocaleString("ru-RU")+" ₽"}
function render(){
 const xp=totalXP(),lv=1+Math.floor(xp/200),rem=xp%200;
 document.querySelector("#level").textContent=lv;document.querySelector("#totalxp").textContent=xp;
 document.querySelector("#levelxp").textContent=`${rem} / 200 XP до следующего уровня`;document.querySelector("#levelbar").style.width=(rem/2)+"%";
 document.querySelector("#fundtop").textContent=fmt(state.fund);document.querySelector("#shifttop").textContent=`${state.shifts}/20`;
 document.querySelector("#fundvalue").textContent=fmt(state.fund);document.querySelector("#fundpct").textContent=(Math.min(100,state.fund/250000*100)).toFixed(1)+"%";document.querySelector("#fundbar").style.width=Math.min(100,state.fund/250000*100)+"%";
 document.querySelector("#shiftvalue").textContent=fmt(state.shifts*1000);document.querySelector("#shiftcount").textContent=`${state.shifts} из 20 смен`;document.querySelector("#shiftbar").style.width=(state.shifts/20*100)+"%";
 document.querySelector("#days").innerHTML=DAYS.map(d=>`<button data-day="${d.id}" class="${state.day===d.id?"active":""}">${d.id}</button>`).join("");
 const d=DAYS.find(x=>x.id===state.day);document.querySelector("#daylabel").textContent=d.name.toUpperCase();document.querySelector("#daytitle").textContent=d.title;
 const qDone=d.q.filter((q,i)=>completed("q"+i)).length;const hDone=HABITS.filter((h,i)=>completed("h"+i)).length;
 const dayxp=d.q.reduce((s,q,i)=>s+(completed("q"+i)?q[3]:0),0)+HABITS.reduce((s,h,i)=>s+(completed("h"+i)?parseInt(h[1]):0),0);
 document.querySelector("#dayxp").textContent=dayxp+" XP";document.querySelector("#dayprogress").textContent=`${qDone+hDone} выполнено`;
 document.querySelector("#daycount").textContent=`${qDone+hDone} квестов`;
 document.querySelector("#daybar").style.width=((qDone+hDone)/(d.q.length+HABITS.length)*100)+"%";
 document.querySelector("#quests").innerHTML=d.q.map((q,i)=>`<button class="quest ${completed("q"+i)?"done":""}" data-quest="q${i}"><span class="check">${completed("q"+i)?"✓":""}</span><span class="questbody"><span class="questmeta">${q[0]} · ${q[2]}</span><br><span class="questtitle">${q[1]}</span></span><span class="xp">+${q[3]} XP</span></button>`).join("");
 document.querySelector("#habits").innerHTML=HABITS.map((h,i)=>`<label class="habit"><input type="checkbox" data-habit="h${i}" ${completed("h"+i)?"checked":""}><span style="flex:1">${h[0]}</span><span class="xp">${h[1]}</span></label>`).join("");
 document.querySelector("#overlap").classList.toggle("hide",!["ПН","ЧТ"].includes(state.day));
 document.querySelector("#attributes").innerHTML=ATTR.map(a=>`<div class="row" style="background:#222f43;padding:12px;border-radius:12px"><div><b>${a[0]}</b><div class="small muted">${a[2]}</div></div><span style="color:var(--gold)">${xp} XP</span></div>`).join("");
 document.querySelector("#achievements").innerHTML=[["🌅","Ранний подъём","Выполни утренний ритуал"],["💪","Воин","Заверши силовую тренировку"],["📚","Ученик","Отметь учебную миссию"],["❤️","Семьянин","Проведи время вместе"],["🚕","Золотые колёса","Заверши первую смену такси"],["💍","Первый вклад","Пополнить свадебный фонд"]].map((a,i)=>`<div class="row" style="background:#222f43;padding:12px;border-radius:12px"><div><b>${a[0]} ${a[1]}</b><div class="small muted">${a[2]}</div></div><span>${[...Object.keys(state.done).filter(k=>state.done[k])].length>0||state.shifts>0||state.fund>0?"🏅":"🔒"}</span></div>`).join("");
 renderDuty();
}
function renderDuty(){const now=new Date(),y=now.getFullYear(),m=now.getMonth();const dates=[18,21,27,30];let html=`<div class="row"><b>Дежурства · ${now.toLocaleDateString("ru-RU",{month:"long",year:"numeric"})}</b><span class="small muted">18 / 21 / 27 / 30</span></div><div class="days" style="grid-template-columns:repeat(4,1fr);margin-top:10px">`;
 dates.forEach(day=>{const dt=new Date(y,m,day);const past=dt<new Date(y,m,now.getDate());html+=`<div class="stat" style="text-align:center;padding:12px"><div class="eyebrow">${dt.toLocaleDateString("ru-RU",{weekday:"short"})}</div><div class="big" style="font-size:1.5rem">${day}</div><div class="small muted">Сутки</div></div>`});html+="</div><p class='small muted'>На следующий день после каждой даты — восстановление. Если дата выпадает на 30-е число, календарь учитывает только существующий день месяца.</p>";document.querySelector("#dutycalendar").innerHTML=html}
document.addEventListener("click",e=>{
 const day=e.target.closest("[data-day]");if(day){state.day=day.dataset.day;save()}
 const q=e.target.closest("[data-quest]");if(q)toggle(q.dataset.quest);
 const tab=e.target.closest("[data-tab]");if(tab){document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b===tab));document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("hide",p.id!==tab.dataset.tab))}
});
document.addEventListener("change",e=>{if(e.target.dataset.habit)toggle(e.target.dataset.habit)});
document.querySelector("#resetday").onclick=()=>{if(confirm("Сбросить отметки выбранного дня?")){Object.keys(state.done).filter(k=>k.startsWith(state.day+":")).forEach(k=>delete state.done[k]);save()}};
document.querySelector("#addshift").onclick=()=>{if(state.shiftMonth!==new Date().toISOString().slice(0,7)){state.shiftMonth=new Date().toISOString().slice(0,7);state.shifts=0}state.shifts=Math.min(20,state.shifts+1);save()};
document.querySelector("#resetshift").onclick=()=>{if(confirm("Сбросить счётчик смен для нового месяца?")){state.shifts=0;state.shiftMonth=new Date().toISOString().slice(0,7);save()}};
document.querySelector("#addfund").onclick=()=>{const v=Math.max(0,Number(document.querySelector("#fundinput").value)||0);state.fund+=v;document.querySelector("#fundinput").value="";save()};
document.querySelector("#fundplus").onclick=()=>{state.fund+=1000;save()};document.querySelector("#fundminus").onclick=()=>{state.fund=Math.max(0,state.fund-1000);save()};
document.querySelector("#tipsbtn").onclick=()=>document.querySelector("#tips").classList.toggle("hide");
document.querySelector("#export").onclick=()=>{const a=document.createElement("a"),blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});a.href=URL.createObjectURL(blob);a.download="life-rpg-save.json";a.click();URL.revokeObjectURL(a.href)};
document.querySelector("#importbtn").onclick=()=>document.querySelector("#importfile").click();
document.querySelector("#importfile").onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const s=JSON.parse(await f.text());if(!s||typeof s!=="object")throw Error();state={...state,...s};save();alert("Сохранение импортировано")}catch{alert("Не удалось прочитать файл сохранения")}};
document.querySelector("#wipe").onclick=()=>{if(confirm("Точно удалить весь прогресс? Сначала экспортируй сохранение, если оно нужно.")){localStorage.removeItem(KEY);state={day:"ПН",done:{},fund:0,shifts:0,shiftMonth:new Date().toISOString().slice(0,7),tab:"map"};save()}};
load();render();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;const b=document.createElement("button");b.textContent="Установить приложение";b.className="primary";b.style.position="fixed";b.style.bottom="15px";b.style.right="15px";b.style.zIndex="5";document.body.appendChild(b);b.onclick=async()=>{deferredPrompt.prompt();await deferredPrompt.userChoice;b.remove();deferredPrompt=null}});
