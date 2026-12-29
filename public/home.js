const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
// open or closed, Rochester time
{ const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",weekday:"short",hour:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const close=/Mon|Tue|Wed|Thu/.test(p.weekday)?18:/Fri|Sat/.test(p.weekday)?17:0, h=+p.hour;
  $("#open").textContent = h>=8&&h<close ? `Open until ${close-12} today` : ""; }
// services: the word nearest your scroll position lights up
{ const sec=$(".menu"), btn=[...sec.querySelectorAll("button")], img=[...sec.querySelectorAll(".bgs img")], inf=[...sec.querySelectorAll(".infos>div")]; let cur=0;
  const span=()=>sec.offsetHeight-innerHeight;
  const set=i=>{if(i===cur)return;cur=i;btn.forEach((b,k)=>k===i?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current"));img.forEach((x,k)=>x.classList.toggle("act",k===i));inf.forEach((x,k)=>x.classList.toggle("act",k===i))};
  addEventListener("scroll",()=>{const y=-sec.getBoundingClientRect().top; if(y<-innerHeight||y>span()+innerHeight)return; set(Math.max(0,Math.min(btn.length-1,Math.floor(y/span()*btn.length))))},{passive:true});
  btn.forEach((b,i)=>b.addEventListener("click",()=>scrollTo({top:sec.offsetTop+span()*(i+.5)/btn.length,behavior:still?"auto":"smooth"})));
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){img.forEach(x=>x.loading="eager");o.disconnect()}},{rootMargin:"800px"}).observe(sec); }
$(".rocker").addEventListener("click",e=>{const b=e.currentTarget,on=$("#subs").classList.toggle("lit");b.setAttribute("aria-checked",on)});
// builder teaser
{ const base={veh:"suv",paint:"#eef1f3",wrap:"",tux:true,chrome:true,smoke:false,led:"",ppf:false,remote:false,audio:false,front:0,rear:20,back:20};
  const looks=[{},{wrap:"#1f7a4d",led:"#21d07a",smoke:true},{veh:"car",wrap:"#eba3bd",rear:70,led:"#ff3b6b"},{veh:"car",paint:"#23282e",tux:false,rear:70,led:"rainbow",remote:true}]; let i=0;
  const show=()=>{$("#demo").innerHTML=carSVG({...base,...looks[i]})}; show();
  if(!still) setInterval(()=>{i=(i+1)%looks.length;show()},2600); }
