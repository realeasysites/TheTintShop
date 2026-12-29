const T={0:["No film","This is the view from across the street with nothing on the glass."],70:["70%","Barely there. The lightest shade, and what New York wants on your front windows."],50:["50%","A light tint. Takes the edge off the glare."],35:["35%","The classic. Clearly tinted, and you can still see in up close."],20:["20%","Dark. Hard to see in during the day."],5:["5%","Limo black. Nobody sees in, and it's hard to see out at night."]};
const f=document.getElementById("film"), t=document.getElementById("shadeT"), s=document.getElementById("shades");
s.innerHTML=Object.keys(T).map(Number).sort((a,b)=>a?b?b-a:1:-1).map(v=>`<button type="button" data-v="${v}">${T[v][0]}</button>`).join("");
function set(v){ // light let through, converted for how screens show brightness
  f.style.opacity = v ? 1-Math.pow(v/100,1/2.2) : 0; f.classList.remove("roll"); void f.offsetWidth; f.classList.add("roll");
  t.innerHTML=`<b>${T[v][0]}.</b> ${T[v][1]}`; s.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v==v)); }
s.addEventListener("click",e=>{if(e.target.dataset.v)set(+e.target.dataset.v)}); set(35);
