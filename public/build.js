const SHADES = [[0,"None"],[70,"70%"],[50,"50%"],[35,"35%"],[20,"20%"],[5,"5%"]];
const ZONES = {front:"Front side windows", rear:"Rear side windows", back:"Back window"};
const COLORS=[["#eef1f3","White"],["#23282e","Black"],["#a9b1b8","Silver"],["#2557b4","Blue"],["#b3202a","Red"],["#eba3bd","Pearl pink"],["#1f7a4d","Green"],["#e8b81e","Yellow"]];
const LEDS=[["","Off"],["#2f7dff","Blue"],["#ff3b6b","Red"],["#b04dff","Purple"],["#21d07a","Green"],["rainbow","Chameleon"]];
const state = {veh:"suv", paint:"#eef1f3", wrap:"", tux:true, chrome:false, smoke:false, led:"", ppf:false, remote:false, audio:false, front:0, rear:20, back:20};
let tab="wrap";
const draw = () => {$("#car").innerHTML=carSVG(state)};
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
  const list=items();
  $("#items").innerHTML=list.map(x=>`<li>${x}</li>`).join("")||"<li>Nothing picked yet</li>";
  $("#useSetup").textContent=list.length>1?`Get one quote for all ${list.length}`:"Get a quote";
}
$("#tabs").addEventListener("click",e=>{const t=e.target.dataset.tab;if(!t)return;tab=t;panel();verdict();$(`[data-tab=${t}]`).focus({preventScroll:true})});
$("#panel").addEventListener("change",e=>{const {name,value,type,checked}=e.target; state[name]= type==="checkbox"?checked : name in ZONES ? +value : value; draw(); verdict(); sync()});
window.buildItems = items;
const q=new URLSearchParams(location.search).get("tab"); if(PANELS[q]) tab=q;
panel(); draw(); verdict(); sync();
