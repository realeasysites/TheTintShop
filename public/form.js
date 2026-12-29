const $ = s => document.querySelector(s);
const form = $("#form");
if(form.service){
  const label=()=>{const b=/Home|Commercial/.test(form.service.value);$("#vehT").textContent=b?"Town, and roughly how many windows":"Year, make and model";form.vehicle.placeholder=b?"Pittsford, about 6 windows":"2024 Cadillac Escalade"};
  const pick=v=>{form.service.value=v;label()};
  form.service.addEventListener("change",label);
  document.querySelectorAll("[data-svc]").forEach(a=>a.addEventListener("click",()=>pick(a.dataset.svc)));
  const s=new URLSearchParams(location.search).get("s"); if(s) pick(s);
}
form.addEventListener("submit",e=>{
  e.preventDefault(); const f=form, bad=[];
  for(const n of ["name","phone"]){const ok = n==="phone" ? f[n].value.replace(/\D/g,"").length>=10 : f[n].value.trim(); f[n].setAttribute("aria-invalid",!ok); if(!ok) bad.push(n)}
  if(bad.length){$("#err").textContent = bad.length===2 ? "Add your name and a 10-digit phone number so we can reach you." : bad[0]==="name" ? "Add your name so we know who to ask for." : "Add a 10-digit phone number so we can reach you."; f[bad[0]].focus(); return}
  $("#err").textContent="";
  const items=window.buildItems?.()||null;
  const lead={id:Date.now(),at:Date.now(),status:"New",service:f.service?.value||"Build",items:items?.length?items:null,vehicle:f.vehicle.value.trim(),name:f.name.value.trim(),phone:f.phone.value.trim(),reach:f.reach.value,notes:f.notes.value.trim()};
  try{const k="tintshop-demo",a=JSON.parse(localStorage.getItem(k)||"[]");a.unshift(lead);localStorage.setItem(k,JSON.stringify(a))}catch{}
  const d=$("#done"); d.innerHTML=`<b>That worked. This is a preview, so nothing was sent to the shop.</b><br>On the live site, this would alert the shop right away. <a href="admin/">See it on the owner's dashboard</a>`; d.hidden=false; d.focus(); f.querySelector("button[type=submit]").hidden=true;
});
