const $ = s => document.querySelector(s);
const SHADES = [[0,"None"],[70,"70%"],[50,"50%"],[35,"35%"],[20,"20%"],[5,"5%"]];
const OPAC = {0:.05,70:.24,50:.44,35:.62,20:.8,5:.96};
const ZONES = {front:"Front side windows", rear:"Rear side windows", back:"Back window"};
const state = {veh:"car", paint:"#2557b4", front:0, rear:0, back:20};
let used = false;

const WELL = "L750 256A60 60 0 0 0 630 256L265 256A60 60 0 0 0 145 256L80 254C66 252 60 245 60 232Z";
const CARS = {
  car:{body:"M60 232C58 205 70 190 100 182L255 160C300 125 350 82 400 72C470 62 560 64 612 80C662 97 705 135 735 151L822 159C846 164 852 185 850 215L848 240C846 252 838 256 825 256"+WELL,
    ws:"M264 158L384 82L399 82L294 157Z", front:"M307 156C340 124 375 98 412 87L478 82L478 154Z", rear:"M492 154L492 82C545 80 590 87 615 98C640 111 660 133 672 151Z", back:"M686 151C667 125 647 108 630 95L643 98C682 118 705 137 722 151Z",
    seams:"M485 80V240M300 160C296 190 292 225 290 244M672 156C668 180 655 195 640 205", line:"M112 190C300 176 640 170 838 178", h:[430,570]},
  suv:{body:"M62 222C58 178 66 156 98 150L262 138C290 100 318 66 352 50C450 38 720 38 812 48C832 52 838 100 846 146C852 180 852 210 850 238C848 252 838 256 825 256"+WELL,
    ws:"M269 137L344 60L358 60L298 136Z", front:"M311 135C330 108 350 82 374 65L462 61L462 134Z", rear:"M476 134L476 60L604 59L604 134ZM618 134L618 59L752 61L768 134Z", back:"M784 134L768 62L806 65C818 84 824 110 829 134Z",
    seams:"M469 58V242M611 58V196M306 140C300 176 296 222 298 244", line:"M106 172C300 158 640 152 846 160", h:[425,550]}
};
function draw(){
  const c = CARS[state.veh], seat = x => `<path d="M${x} 158C${x-4} 130 ${x+2} 112 ${x+14} 110H${x+28}C${x+38} 114 ${x+38} 140 ${x+40} 158Z" fill="#5d6d7c"/><rect x="${x+10}" y="92" width="24" height="16" rx="6" fill="#5d6d7c"/>`;
  $("#carBody").innerHTML = `<path class="body" id="paintP" d="${c.body}" fill="${state.paint}" stroke="#0b1524" stroke-opacity=".5" stroke-width="2"/><path d="${c.body}" fill="url(#sh)"/>
  <clipPath id="gc"><path d="${c.ws}${c.front}${c.rear}${c.back}"/></clipPath><g clip-path="url(#gc)"><rect x="240" y="50" width="600" height="112" fill="url(#in)"/>${seat(c.h[0])}${seat(c.h[1])}<path d="M352 158L366 122" stroke="#5d6d7c" stroke-width="7" stroke-linecap="round"/></g>
  <path d="${c.ws}" fill="#0b1524" fill-opacity=".05"/>
  ${["front","rear","back"].map(z=>`<path class="glass" id="g-${z}" d="${c[z]}" fill="#060a10" fill-opacity="${OPAC[state[z]]}"/>`).join("")}
  <g clip-path="url(#gc)"><path d="M400 60L340 165H372L432 60ZM580 60L520 165H535L595 60Z" fill="#fff" opacity=".2"/></g>
  <path d="${c.ws}${c.front}${c.rear}${c.back}" fill="none" stroke="#0b1524" stroke-width="3" stroke-linejoin="round"/>
  <path d="${c.seams}" fill="none" stroke="#0b1524" stroke-opacity=".45" stroke-width="2"/><path d="${c.line}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.5"/>
  <path d="M296 160L318 146H338L334 163H300Z" fill="${state.paint}" stroke="#0b1524" stroke-opacity=".6" stroke-width="2"/>
  <rect x="505" y="178" width="34" height="7" rx="3.5" fill="#0b1524" opacity=".5"/><path d="M72 196C86 188 104 186 122 186L112 204C96 208 80 208 70 206Z" fill="#fdf6df" stroke="#0b1524" stroke-opacity=".5"/><path d="M850 186L826 184L822 202L851 206Z" fill="#c4262e"/>`;
}
function verdict(){
  const v=$("#verdict"), car=state.veh==="car", dark=[];
  if(state.front && state.front<70) dark.push("front side windows");
  if(car && state.rear && state.rear<70) dark.push("rear side windows");
  let cls="", t, d;
  if(dark.length){ cls="no"; t="Too dark for New York"; d=`On ${car?"a car":"an SUV, van or truck"}, the ${dark.join(" and ")} must let at least 70% of light through. Go lighter there, or ask us about a medical exemption.`; }
  else if(state.front===70 || (car && state.rear===70)){ cls="ask"; t="Right at the 70% line"; d="Your glass already blocks a little light, so 70% film can land just under the limit. We'll go over it with you before anything goes on."; }
  else if(!state.front && !state.rear && !state.back){ t="No tint yet"; d="Pick a shade to see it on the car."; }
  else { t="Good to go in New York"; d=(state.back && state.back<70) ? "The back window can be this dark as long as you have mirrors on both sides." : "This setup meets the state's 70% rule."; }
  v.className="verdict "+cls; v.innerHTML=`<i></i><div><b>${t}</b>${d}</div>`;
}
function rows(){
  $("#rows").innerHTML = Object.entries(ZONES).map(([z,l])=>`<fieldset class="row"><legend>${l}</legend>${SHADES.map(([n,t])=>{const o=OPAC[n],m=k=>Math.round(k+(8-k)*o);return `<label><input type="radio" name="${z}" value="${n}" ${state[z]===n?"checked":""} aria-label="${l}: ${t}"><span style="background:rgb(${m(250)},${m(252)},${m(254)});color:${o>.5?"#fff":"#0b1524"}">${t}</span></label>`}).join("")}</fieldset>`).join("");
}
const setupText = () => [state.veh==="car"?"Car":"SUV, van or truck", ...Object.entries(ZONES).filter(([z])=>state[z]).map(([z,l])=>`${l}: ${state[z]}%`)].join(", ");
function syncForm(){
  const s=$("#service").value, tint=s==="Vehicle window tint", bld=/Home|Commercial/.test(s);
  $("#vehT").textContent = bld ? "Town, and roughly how many windows" : "Year, make and model";
  $("#vehicle").placeholder = bld ? "Pittsford, about 6 windows" : "2021 Honda Civic";
  $("#setup").hidden = !(tint && used); $("#setup").innerHTML = `<b>Your setup</b>${setupText()} <a href="#tint">Change</a>`;
}
$(".controls").addEventListener("change", e=>{
  const {name,value}=e.target;
  if(name==="veh"){state.veh=value;draw()} else if(name==="paint"){state.paint=value;draw()} else {state[name]=+value;$("#g-"+name).style.fillOpacity=OPAC[value]}
  verdict(); syncForm();
});
$("#useSetup").addEventListener("click",()=>{used=true;$("#service").selectedIndex=0;syncForm()});
document.querySelectorAll("[data-svc]").forEach(a=>a.addEventListener("click",()=>{$("#service").value=a.dataset.svc;syncForm()}));
$("#service").addEventListener("change",syncForm);
$("#form").addEventListener("submit",e=>{
  e.preventDefault(); const f=e.target, bad=[];
  for(const n of ["name","phone"]){const ok = n==="phone" ? f[n].value.replace(/\D/g,"").length>=10 : f[n].value.trim(); f[n].setAttribute("aria-invalid",!ok); if(!ok) bad.push(n)}
  if(bad.length){$("#err").textContent = bad.length===2 ? "Add your name and a 10-digit phone number so we can reach you." : bad[0]==="name" ? "Add your name so we know who to ask for." : "Add a 10-digit phone number so we can reach you."; f[bad[0]].focus(); return}
  $("#err").textContent="";
  const lead={id:Date.now(),at:Date.now(),status:"New",service:f.service.value,vehicle:f.vehicle.value.trim(),name:f.name.value.trim(),phone:f.phone.value.trim(),reach:f.reach.value,notes:f.notes.value.trim(),setup:used&&f.service.selectedIndex===0?{...state}:null};
  try{const k="tintshop-demo",a=JSON.parse(localStorage.getItem(k)||"[]");a.unshift(lead);localStorage.setItem(k,JSON.stringify(a))}catch{}
  const d=$("#done"); d.innerHTML=`<b>That worked. This is a preview, so nothing was sent to the shop.</b><br>On the live site, this would alert the shop right away. <a href="admin/">See it on the owner's dashboard</a>`; d.hidden=false; d.focus(); f.querySelector("button").hidden=true;
});
$("#grid").innerHTML = window.PHOTOS.map(([f,a,c])=>`<figure><img src="img/${f}" alt="${a}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join("");
rows(); draw(); verdict(); syncForm();
