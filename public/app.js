const $ = s => document.querySelector(s);
const SHADES = [[0,"None"],[70,"70%"],[50,"50%"],[35,"35%"],[20,"20%"],[5,"5%"]];
const OPAC = {0:.05,70:.24,50:.44,35:.62,20:.8,5:.96};
const ZONES = {front:"Front side windows", rear:"Rear side windows", back:"Back window"};
const COLORS=[["#eef1f3","White"],["#23282e","Black"],["#a9b1b8","Silver"],["#2557b4","Blue"],["#b3202a","Red"],["#eba3bd","Pearl pink"],["#1f7a4d","Green"],["#e8b81e","Yellow"]];
const LEDS=[["","Off"],["#2f7dff","Blue"],["#ff3b6b","Red"],["#b04dff","Purple"],["#21d07a","Green"],["rainbow","Chameleon"]];
const state = {veh:"suv", paint:"#eef1f3", wrap:"", tux:true, chrome:false, smoke:false, led:"", ppf:false, remote:false, audio:false, front:0, rear:20, back:20};
let tab="wrap";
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
  const c = CARS[state.veh], suv=state.veh==="suv", color=state.wrap||state.paint, belt=suv?139:157, lc=state.led==="rainbow"?"url(#rb)":state.led, seat = x => `<path d="M${x} 158C${x-4} 130 ${x+2} 112 ${x+14} 110H${x+28}C${x+38} 114 ${x+38} 140 ${x+40} 158Z" fill="#5d6d7c"/><rect x="${x+10}" y="92" width="24" height="16" rx="6" fill="#5d6d7c"/>`;
  $("#carBody").innerHTML = `<path class="body" id="paintP" d="${c.body}" fill="${color}" stroke="#0b1524" stroke-opacity=".5" stroke-width="2"/>
  <defs><clipPath id="bc"><path d="${c.body}"/></clipPath><linearGradient id="rb"><stop offset="0" stop-color="#ff3b6b"/><stop offset=".3" stop-color="#ffb21a"/><stop offset=".55" stop-color="#21d07a"/><stop offset=".8" stop-color="#2f7dff"/><stop offset="1" stop-color="#b04dff"/></linearGradient></defs>
  ${state.tux?`<g clip-path="url(#bc)"><rect x="${suv?262:255}" y="30" width="${suv?620:475}" height="${belt-30}" fill="#0c1016"/></g>`:""}<path d="${c.body}" fill="url(#sh)"/>
  <path d="M${suv?300:300} ${belt+2}H${suv?772:690}" stroke="${state.chrome||state.tux?"#0c1016":"#fff"}" stroke-width="5"/>
  ${state.ppf?`<g clip-path="url(#bc)"><rect x="40" y="100" width="${suv?232:225}" height="170" fill="url(#film)"/></g><path d="M${suv?272:265} ${belt+3}V250" stroke="#ffb21a" stroke-width="4" stroke-dasharray="9 7"/>`:""}
  <clipPath id="gc"><path d="${c.ws}${c.front}${c.rear}${c.back}"/></clipPath><g clip-path="url(#gc)"><rect x="240" y="50" width="600" height="112" fill="${state.led?"#141b26":"url(#in)"}"/>${seat(c.h[0])}${seat(c.h[1])}<path d="M352 158L366 122" stroke="#5d6d7c" stroke-width="7" stroke-linecap="round"/>${state.led?`<rect x="250" y="50" width="590" height="112" fill="${lc}" opacity=".3"/><path d="M280 ${belt-12}L820 ${belt-13}" stroke="${lc}" stroke-width="7"/>`:""}</g>
  <path d="${c.ws}" fill="#0b1524" fill-opacity=".05"/>
  ${["front","rear","back"].map(z=>`<path class="glass" id="g-${z}" d="${c[z]}" fill="#060a10" fill-opacity="${OPAC[state[z]]}"/>`).join("")}
  <g clip-path="url(#gc)"><path d="M400 60L340 165H372L432 60ZM580 60L520 165H535L595 60Z" fill="#fff" opacity=".2"/></g>
  <path d="${c.ws}${c.front}${c.rear}${c.back}" fill="none" stroke="#0b1524" stroke-width="3" stroke-linejoin="round"/>
  <path d="${c.seams}" fill="none" stroke="#0b1524" stroke-opacity=".45" stroke-width="2"/><path d="${c.line}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2.5"/>
  <path d="M296 160L318 146H338L334 163H300Z" fill="${state.tux?"#0c1016":color}" stroke="#0b1524" stroke-opacity=".6" stroke-width="2"/>
  <rect x="503" y="176" width="38" height="9" rx="4.5" fill="${state.chrome?"#0c1016":"#e3e9ee"}" stroke="#0b1524" stroke-opacity=".5"/><path d="M72 196C86 188 104 186 122 186L112 204C96 208 80 208 70 206Z" fill="#fdf6df" stroke="#0b1524" stroke-opacity=".5"/><path d="M850 186L826 184L822 202L851 206Z" fill="#c4262e"/>${state.smoke?`<path d="M72 196C86 188 104 186 122 186L112 204C96 208 80 208 70 206ZM850 186L826 184L822 202L851 206Z" fill="#0a0d12" opacity=".68"/>`:""}
  ${state.led?`<ellipse cx="455" cy="301" rx="170" ry="9" fill="${lc}" filter="url(#glow)" opacity=".9"/>`:""}
  ${state.remote?`<path d="M76 190L0 176V236L72 206Z" fill="url(#beam)"/><g fill="#8fa3b8" opacity=".75"><circle cx="862" cy="246" r="8"/><circle cx="876" cy="236" r="10"/><circle cx="888" cy="221" r="12"/></g>`:""}
  ${state.audio?`<g fill="none" stroke="#ffb21a" stroke-width="5" stroke-linecap="round"><path d="M${suv?560:560} 214a18 18 0 0 1 0 26M${suv?574:574} 205a30 30 0 0 1 0 44M588 196a42 42 0 0 1 0 62"/></g><circle cx="545" cy="227" r="9" fill="#ffb21a"/>`:""}`;
}
const NOTES={wrap:["New color, same paint underneath","Go all in with a full wrap, or just black out the top and trim."],lights:["10 or 18 pieces","Doors, dash and floor. Solid, chameleon, blink or running dots, controlled from a button or your phone."],extras:["Do it in one visit","Tell us everything you want done and we'll quote it together."]};
function verdict(){
  if(tab!=="tint"){const n=NOTES[tab];$("#verdict").className="verdict note";$("#verdict").innerHTML=`<div><b>${n[0]}</b>${n[1]}</div>`;return}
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
const tintRows = () => Object.entries(ZONES).map(([z,l])=>`<fieldset class="row"><legend>${l}</legend>${SHADES.map(([n,t])=>{const o=OPAC[n],m=k=>Math.round(k+(8-k)*o);return `<label><input type="radio" name="${z}" value="${n}" ${state[z]===n?"checked":""} aria-label="${l}: ${t}"><span style="background:rgb(${m(250)},${m(252)},${m(254)});color:${o>.5?"#fff":"#0b1524"}">${t}</span></label>`}).join("")}</fieldset>`).join("");
const dots = (name,list,cur) => list.map(([v,l])=>`<label style="--c:${v==="rainbow"?"conic-gradient(#ff3b6b,#ffb21a,#21d07a,#2f7dff,#b04dff,#ff3b6b)":v||"repeating-linear-gradient(45deg,#fff 0 6px,#c3d2e0 6px 12px)"}"><input type="radio" name="${name}" value="${v}" ${cur===v?"checked":""} aria-label="${l}"><span></span></label>`).join("");
const check = (k,t,d) => `<label class="chk"><input type="checkbox" name="${k}" ${state[k]?"checked":""}><span><b>${t}</b>${d}</span></label>`;
const PANELS = {
  wrap:()=>`<fieldset class="seg"><legend>Vehicle</legend>${[["car","Car"],["suv","SUV, van or truck"]].map(([v,l])=>`<label><input type="radio" name="veh" value="${v}" ${state.veh===v?"checked":""}><span>${l}</span></label>`).join("")}</fieldset>
    <fieldset class="paint"><legend>Your paint now</legend>${dots("paint",COLORS.slice(0,5),state.paint)}</fieldset>
    <fieldset class="paint"><legend>Full wrap</legend>${dots("wrap",[["","No wrap"],...COLORS.slice(1)],state.wrap)}</fieldset>${check("tux","Tuxedo top","Gloss black roof, mirrors and trim")}${check("chrome","Chrome delete","Black out the handles and trim")}`,
  tint:tintRows,
  lights:()=>`<fieldset class="paint"><legend>LED interior</legend>${dots("led",LEDS,state.led)}</fieldset>${check("smoke","Headlight and tail light tint","We'll go over what's street legal first")}`,
  extras:()=>check("ppf","Paint protection film","Hood, bumper and fenders")+check("remote","Remote start","Key fob, factory remote or phone")+check("audio","Car audio","Speakers, subs or a new stereo")
};
const cname = v => COLORS.find(c=>c[0]===v)[1];
function items(){
  const a=[]; if(state.wrap) a.push(`Full wrap, ${cname(state.wrap).toLowerCase()}`); if(state.tux) a.push("Tuxedo top"); if(state.chrome) a.push("Chrome delete");
  const t=Object.entries({front:"front sides",rear:"rear sides",back:"back window"}).filter(([z])=>state[z]).map(([z,l])=>`${l} ${state[z]}%`); if(t.length) a.push("Tint: "+t.join(", "));
  if(state.led) a.push(`LED interior, ${LEDS.find(l=>l[0]===state.led)[1].toLowerCase()}`); if(state.smoke) a.push("Headlight and tail light tint"); if(state.ppf) a.push("Paint protection film"); if(state.remote) a.push("Remote start"); if(state.audio) a.push("Car audio"); return a;
}
function panel(){
  $("#tabs").innerHTML=[["wrap","Wrap"],["tint","Tint"],["lights","Lights"],["extras","Extras"]].map(([k,l])=>`<button type="button" data-tab="${k}" aria-pressed="${k===tab}">${l}</button>`).join("");
  $("#panel").innerHTML=PANELS[tab]();
}
function sync(){
  const list=items(), s=$("#service").value, bld=/Home|Commercial/.test(s)&&!used;
  $("#items").innerHTML=list.map(x=>`<li>${x}</li>`).join("")||"<li>Nothing picked yet</li>";
  $("#useSetup").textContent=list.length>1?`Get one quote for all ${list.length}`:"Get a quote on this build";
  $("#vehT").textContent = bld ? "Town, and roughly how many windows" : "Year, make and model";
  $("#vehicle").placeholder = bld ? "Pittsford, about 6 windows" : "2024 Cadillac Escalade";
  const on=used&&list.length>0; $("#setup").hidden=!on; $("#svcL").hidden=on;
  $("#setup").innerHTML=`<b>Your build</b><ul>${list.map(x=>`<li>${x}</li>`).join("")}</ul><a href="#tint">Change it</a> or <button type="button" id="clr">ask about something else</button>`;
}
$("#tabs").addEventListener("click",e=>{const t=e.target.dataset.tab;if(!t)return;tab=t;panel();verdict();$(`[data-tab=${t}]`).focus({preventScroll:true})});
$("#panel").addEventListener("change",e=>{const {name,value,type,checked}=e.target; state[name]= type==="checkbox"?checked : name in ZONES ? +value : value; draw(); verdict(); sync()});
$("#useSetup").addEventListener("click",()=>{used=true;sync()});
$("#setup").addEventListener("click",e=>{if(e.target.id==="clr"){used=false;sync();$("#service").focus()}});
document.querySelectorAll("[data-svc]").forEach(a=>a.addEventListener("click",()=>{used=false;$("#service").value=a.dataset.svc;sync()}));
$("#service").addEventListener("change",sync);
$("#form").addEventListener("submit",e=>{
  e.preventDefault(); const f=e.target, bad=[];
  for(const n of ["name","phone"]){const ok = n==="phone" ? f[n].value.replace(/\D/g,"").length>=10 : f[n].value.trim(); f[n].setAttribute("aria-invalid",!ok); if(!ok) bad.push(n)}
  if(bad.length){$("#err").textContent = bad.length===2 ? "Add your name and a 10-digit phone number so we can reach you." : bad[0]==="name" ? "Add your name so we know who to ask for." : "Add a 10-digit phone number so we can reach you."; f[bad[0]].focus(); return}
  $("#err").textContent="";
  const lead={id:Date.now(),at:Date.now(),status:"New",service:used?"Build":f.service.value,items:used?items():null,vehicle:f.vehicle.value.trim(),name:f.name.value.trim(),phone:f.phone.value.trim(),reach:f.reach.value,notes:f.notes.value.trim(),setup:null};
  try{const k="tintshop-demo",a=JSON.parse(localStorage.getItem(k)||"[]");a.unshift(lead);localStorage.setItem(k,JSON.stringify(a))}catch{}
  const d=$("#done"); d.innerHTML=`<b>That worked. This is a preview, so nothing was sent to the shop.</b><br>On the live site, this would alert the shop right away. <a href="admin/">See it on the owner's dashboard</a>`; d.hidden=false; d.focus(); f.querySelector("button").hidden=true;
});
$("#grid").innerHTML = window.PHOTOS.map(([f,a,c])=>`<figure><img src="img/${f}" alt="${a}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join("");
panel(); draw(); verdict(); sync();

$("#subs button").addEventListener("click",e=>{const on=$("#subs").classList.toggle("lit");e.target.setAttribute("aria-pressed",on);e.target.textContent=on?"Turn the lights off":"Turn the lights on"});
document.querySelectorAll("[data-tabgo]").forEach(a=>a.addEventListener("click",()=>{tab=a.dataset.tabgo;panel();verdict()}));
