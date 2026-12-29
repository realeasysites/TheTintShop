// Draws the car. carSVG(state) returns the full picture.
const OPAC = {0:.05,70:.24,50:.44,35:.62,20:.8,5:.96};
const WELL = "L750 256A60 60 0 0 0 630 256L265 256A60 60 0 0 0 145 256L80 254C66 252 60 245 60 232Z";
const CARS = {
  car:{body:"M60 232C58 205 70 190 100 182L255 160C300 125 350 82 400 72C470 62 560 64 612 80C662 97 705 135 735 151L822 159C846 164 852 185 850 215L848 240C846 252 838 256 825 256"+WELL,
    ws:"M264 158L384 82L399 82L294 157Z", front:"M307 156C340 124 375 98 412 87L478 82L478 154Z", rear:"M492 154L492 82C545 80 590 87 615 98C640 111 660 133 672 151Z", back:"M686 151C667 125 647 108 630 95L643 98C682 118 705 137 722 151Z",
    seams:"M485 80V240M300 160C296 190 292 225 290 244M672 156C668 180 655 195 640 205", line:"M112 190C300 176 640 170 838 178", h:[430,570]},
  suv:{body:"M62 222C58 178 66 156 98 150L262 138C290 100 318 66 352 50C450 38 720 38 812 48C832 52 838 100 846 146C852 180 852 210 850 238C848 252 838 256 825 256"+WELL,
    ws:"M269 137L344 60L358 60L298 136Z", front:"M311 135C330 108 350 82 374 65L462 61L462 134Z", rear:"M476 134L476 60L604 59L604 134ZM618 134L618 59L752 61L768 134Z", back:"M784 134L768 62L806 65C818 84 824 110 829 134Z",
    seams:"M469 58V242M611 58V196M306 140C300 176 296 222 298 244", line:"M106 172C300 158 640 152 846 160", h:[425,550]}
};
function carSVG(state){
  const c = CARS[state.veh], suv=state.veh==="suv", color=state.wrap||state.paint, belt=suv?139:157, lc=state.led==="rainbow"?"url(#rb)":state.led, seat = x => `<path d="M${x} 158C${x-4} 130 ${x+2} 112 ${x+14} 110H${x+28}C${x+38} 114 ${x+38} 140 ${x+40} 158Z" fill="#5d6d7c"/><rect x="${x+10}" y="92" width="24" height="16" rx="6" fill="#5d6d7c"/>`;
    return `<svg viewBox="0 30 900 290" role="img" aria-label="Drawing of the car in this build"><defs>
          <linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8fb"/><stop offset="1" stop-color="#b9c8d4"/></linearGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient>
          <linearGradient id="beam" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#ffb21a" stop-opacity=".7"/><stop offset="1" stop-color="#ffb21a" stop-opacity="0"/></linearGradient>
          <pattern id="film" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="14" height="14" fill="#fff" fill-opacity=".22"/><rect width="5" height="14" fill="#fff" fill-opacity=".5"/></pattern>
          <filter id="glow" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
          <g id="whl"><circle r="51" fill="#14181d"/><circle r="35" fill="#c9d1d8"/><circle r="30" fill="#2a3037"/><g stroke="#c9d1d8" stroke-width="7" stroke-linecap="round"><path d="M0 0V-29M0 0L27.6-9M0 0L17 23.5M0 0L-17 23.5M0 0L-27.6-9"/></g><circle r="7" fill="#eef2f5"/></g>
        </defs><ellipse cx="452" cy="304" rx="410" ry="10" fill="#05060a" opacity=".45"/><path class="body" id="paintP" d="${c.body}" fill="${color}" stroke="#0b1524" stroke-opacity=".5" stroke-width="2"/>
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
  ${state.audio?`<g fill="none" stroke="#ffb21a" stroke-width="5" stroke-linecap="round"><path d="M${suv?560:560} 214a18 18 0 0 1 0 26M${suv?574:574} 205a30 30 0 0 1 0 44M588 196a42 42 0 0 1 0 62"/></g><circle cx="545" cy="227" r="9" fill="#ffb21a"/>`:""}<use href="#whl" x="205" y="253"/><use href="#whl" x="690" y="253"/></svg>`;
}
