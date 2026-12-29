const H=36e5, now=Date.now(), $=s=>document.querySelector(s), esc=s=>String(s??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const ST=["New","Quoted","Booked","Done"], OP={70:.24,50:.44,35:.62,20:.8,5:.96}, Z={front:"Front sides",rear:"Rear sides",back:"Back window"};
let mine=[]; try{mine=JSON.parse(localStorage.getItem("tintshop-demo")||"[]")}catch{}
let leads=[...mine,
 {id:1,at:now-1.2*H,status:"New",items:["Tuxedo or chrome delete","Window tint","Remote start"],vehicle:"2023 Chevy Tahoe",name:"Sample: Dana R.",phone:"585-555-0142",reach:"Text",day:"Saturday, morning",notes:"Need it back by 3 if possible."},
 {id:2,at:now-5*H,status:"New",service:"Remote start or alarm",vehicle:"2019 Subaru Outback",name:"Sample: Marcus T.",phone:"585-555-0117",reach:"Call",notes:"Want to start it from my phone."},
 {id:3,at:now-28*H,status:"Quoted",service:"Commercial building",vehicle:"Henrietta, about 14 windows",name:"Sample: Priya S.",phone:"585-555-0163",reach:"Call",notes:"Frosted film for two conference rooms."},
 {id:4,at:now-52*H,status:"Booked",items:["Paint protection","LED interior"],vehicle:"2025 Ford Mustang GT",name:"Sample: Luis G.",phone:"585-555-0188",reach:"Text",notes:""}];
let tab="All";
const ago=t=>{const h=(Date.now()-t)/H;return h<.05?"Just now":h<1?Math.round(h*60)+" min ago":h<24?Math.round(h)+" hr ago":Math.round(h/24)+(h<36?" day ago":" days ago")};
const save=()=>{try{localStorage.setItem("tintshop-demo",JSON.stringify(leads.filter(l=>l.id>1000)))}catch{}};
function render(){
 $("#tabs").innerHTML=["All",...ST].map(t=>`<button aria-pressed="${t===tab}" data-t="${t}">${t} ${t==="All"?leads.length:leads.filter(l=>l.status===t).length}</button>`).join("");
 $("#list").innerHTML=leads.filter(l=>tab==="All"||l.status===tab).map(l=>{const p=l.phone.replace(/\D/g,"");return `<article data-id="${l.id}"><h2>${esc(l.name)}</h2><p class="meta">${ago(l.at)}, prefers ${l.reach==="Text"?"a text":"a call"}</p><p><b>${l.items?`${l.items.length} ${l.items.length===1?"service":"services"}`:esc(l.service)}</b>${l.vehicle?": "+esc(l.vehicle):""}</p>${l.items?`<div class="glass">${l.items.map(x=>`<span class="it">${esc(x)}</span>`).join("")}</div>`:""}${l.setup?`<div class="glass">${Object.entries(Z).filter(([z])=>l.setup[z]).map(([z,n])=>{const o=OP[l.setup[z]],c=Math.round(250-242*o);return `<span style="background:rgb(${c},${c},${c});color:${o>.5?"#fff":"#0b1524"}">${n} ${l.setup[z]}%</span>`}).join("")}</div>`:""}${l.day?`<p class="day">Wants ${esc(l.day)}</p>`:""}${l.notes?`<p>${esc(l.notes)}</p>`:""}<textarea rows="1" aria-label="Notes for ${esc(l.name)}" placeholder="Your notes">${esc(l.own)}</textarea><div class="act"><a class="p" href="sms:${p}">Text</a><a href="tel:${p}">Call</a><select aria-label="Status">${ST.map(s=>`<option ${s===l.status?"selected":""}>${s}</option>`).join("")}</select><button class="d">Delete</button></div></article>`}).join("")||"<p>Nothing here yet.</p>";
}
const get=e=>leads.find(l=>l.id==e.target.closest("article")?.dataset.id);
document.addEventListener("click",e=>{if(e.target.dataset.t){tab=e.target.dataset.t;render()}
 if(e.target.className==="d"){if(e.target.textContent==="Delete"){e.target.textContent="Tap again to delete";return} const l=get(e);leads=leads.filter(x=>x!==l);save();render()}});
document.addEventListener("change",e=>{const l=get(e);if(!l)return;if(e.target.tagName==="SELECT"){l.status=e.target.value;save();render()}else{l.own=e.target.value;save()}});
render();
