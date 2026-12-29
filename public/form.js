const $ = s => document.querySelector(s);
const form = $("#form");
const boxes=[...form.querySelectorAll("[name=svc]")], picked=()=>boxes.filter(b=>b.checked).map(b=>b.value);
const label=()=>{const p=picked(),b=p.length&&p.every(x=>/Home|Commercial/.test(x));$("#vehT").textContent=b?"Town, and roughly how many windows":"Year, make and model";form.vehicle.placeholder=b?"Pittsford, about 6 windows":"2024 Cadillac Escalade"};
const pick=v=>{const b=boxes.find(b=>b.value===v);if(b){b.checked=true;label()}};
form.addEventListener("change",label);
document.querySelectorAll("[data-svc]").forEach(a=>a.addEventListener("click",()=>pick(a.dataset.svc)));
pick(new URLSearchParams(location.search).get("s"));
// next six days the shop is open (closed Sundays, Christmas and New Year's Day)
{ const out=[], d=new Date(); d.setHours(12,0,0,0);
  while(out.length<6){ d.setDate(d.getDate()+1); const md=`${d.getMonth()+1}/${d.getDate()}`; if(d.getDay()&&md!=="12/25"&&md!=="1/1") out.push(d.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})); }
  $("#days").innerHTML=[["","Just a quote for now"],...out.map(x=>[x,x])].map(([v,l],i)=>`<label><input type="radio" name="day" value="${v}" ${i?"":"checked"}><span>${l}</span></label>`).join("");
  form.addEventListener("change",()=>{const on=!!form.day.value;$("#slot").hidden=!on;form.querySelector("button[type=submit]").textContent=on?"Request this spot":"Send my quote request"}); }
form.addEventListener("submit",e=>{
  e.preventDefault(); const f=form, bad=[];
  for(const n of ["name","phone"]){const ok = n==="phone" ? f[n].value.replace(/\D/g,"").length>=10 : f[n].value.trim(); f[n].setAttribute("aria-invalid",!ok); if(!ok) bad.push(n)}
  if(bad.length){$("#err").textContent = bad.length===2 ? "Add your name and a 10-digit phone number so we can reach you." : bad[0]==="name" ? "Add your name so we know who to ask for." : "Add a 10-digit phone number so we can reach you."; f[bad[0]].focus(); return}
  $("#err").textContent="";
  const items=picked();
  const lead={id:Date.now(),at:Date.now(),status:"New",service:items[0]||"Not sure yet",items:items.length>1?items:null,vehicle:f.vehicle.value.trim(),name:f.name.value.trim(),phone:f.phone.value.trim(),reach:f.reach.value,day:f.day.value?`${f.day.value}, ${f.slot.value.toLowerCase()}`:"",notes:f.notes.value.trim()};
  try{const k="tintshop-demo",a=JSON.parse(localStorage.getItem(k)||"[]");a.unshift(lead);localStorage.setItem(k,JSON.stringify(a))}catch{}
  const d=$("#done"); d.innerHTML=`<b>That worked. This is a preview, so nothing was sent to the shop.</b><br>On the live site, this would alert the shop right away. <a href="admin/">See it on the owner's dashboard</a>`; d.hidden=false; d.focus(); f.querySelector("button[type=submit]").hidden=true;
});
