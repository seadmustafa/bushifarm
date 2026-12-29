export const C={ink:'#16211b',deep:'#12402f',grass:'#2b7a4b',tag:'#ffd02e',sky:'#d3eaf1',line:'#d5ddd7',soft:'#eef5f0',mute:'#4d5b53',pink:'#f0b9a8',obs:'#b04a12',obsbg:'#ffe8d6',hold:'#8a1f3d',holdbg:'#fbe0e7',okbg:'#d9f0e0',ok:'#17603a'};
export const H1="font-family:'Familjen Grotesk','Trebuchet MS',sans-serif;font-weight:700;letter-spacing:-0.02em;line-height:1.05;margin:0;text-wrap:balance";
export const h2=`${H1};font-size:clamp(30px,3.6vw,48px)`;
export const h3="font-family:'Familjen Grotesk','Trebuchet MS',sans-serif;font-weight:700;line-height:1.2;margin:0;font-size:21px";
export const pad='padding:clamp(48px,6vw,88px) clamp(16px,5vw,72px)';
export const wrap='max-width:1240px;margin:0 auto';
const b='display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 22px;border-radius:12px;font-weight:600;font-size:16px;text-decoration:none;cursor:pointer;font-family:inherit;box-sizing:border-box';
export const btn=`${b};background:${C.tag};color:${C.ink};border:0`;
export const btnD=`${b};background:${C.deep};color:#fff;border:0`;
export const btnO=`${b};background:transparent;color:${C.ink};border:2px solid ${C.ink}`;
export const inp=`min-height:48px;padding:0 14px;border-radius:12px;border:1.5px solid #7d8b83;background:#fff;color:${C.ink};font:inherit;font-size:16px;width:100%;box-sizing:border-box`;
export const lab='display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:15px';
export const grid=(min,gap=20)=>`display:grid;grid-template-columns:repeat(auto-fit,minmax(min(${min}px,100%),1fr));gap:${gap}px`;
// ear tag with number; n may be a hole
export const tag=(n,w=64,fill=C.tag)=>`<svg width="${w}" viewBox="0 0 100 124" style="flex:none;display:block" aria-hidden="true"><path d="M38 6 Q50 -3 62 6 L67 30 L88 40 Q96 44 96 53 L96 110 Q96 120 86 120 L14 120 Q4 120 4 110 L4 53 Q4 44 12 40 L33 30Z" fill="${fill}"></path><path d="M82 38 L88 40 Q96 44 96 53 L96 110 Q96 120 86 120 L76 120Z" fill="#000" fill-opacity=".09"></path><circle cx="50" cy="17" r="7" fill="${C.ink}" fill-opacity=".75"></circle><text x="50" y="74" text-anchor="middle" font-family="'Familjen Grotesk',sans-serif" font-weight="700" font-size="17" fill="${C.ink}">AL</text><text x="50" y="106" text-anchor="middle" font-family="'Familjen Grotesk',sans-serif" font-weight="700" font-size="35" fill="${C.ink}">${n}</text></svg>`;
let u=0;
// front calf head
export const head=({coat='#b5602f',blaze='#fff8ee',n='0412',style='width:100%;display:block',body=true,label}={})=>{const i='h'+(++u);return `<svg viewBox="0 0 440 420" style="${style}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>
<defs><clipPath id="${i}"><path d="M142 106 C160 62 260 62 278 106 C300 150 292 200 284 240 C278 278 272 304 262 330 C246 366 174 366 158 330 C148 304 142 278 136 240 C128 200 120 150 142 106Z"></path></clipPath></defs>
${body?`<path d="M96 420 C100 330 130 270 170 250 L262 250 C320 280 372 340 380 420Z" fill="${coat}"></path><path d="M210 250 L262 250 C320 280 372 340 380 420 L230 420Z" fill="#000" fill-opacity=".2"></path><path d="M158 420 C160 380 180 350 210 350 C240 350 262 380 264 420Z" fill="${blaze}"></path>`:''}
<path d="M146 128 C110 92 50 88 18 116 C30 160 90 184 142 170Z" fill="${coat}"></path><path d="M134 132 C104 110 64 106 42 120 C56 146 98 160 134 154Z" fill="${C.pink}"></path>
<path d="M274 128 C310 92 370 88 402 116 C390 160 330 184 278 170Z" fill="${coat}"></path><path d="M274 128 C310 92 370 88 402 116 C390 160 330 184 278 170Z" fill="#000" fill-opacity=".14"></path><path d="M286 132 C316 110 356 106 378 120 C364 146 322 160 286 154Z" fill="${C.pink}"></path>
<g clip-path="url(#${i})"><rect x="110" y="50" width="200" height="320" fill="${coat}"></rect><path d="M190 60 L232 60 C240 120 226 170 240 226 C262 260 280 290 280 370 L140 370 C140 290 160 260 182 226 C194 170 180 120 190 60Z" fill="${blaze}"></path><path d="M214 50 C250 160 230 250 262 370 L330 370 L330 50Z" fill="#000" fill-opacity=".12"></path></g>
<path d="M176 84 C184 58 200 50 212 44 C210 56 222 52 238 50 C234 62 250 70 246 88 C230 104 196 106 176 84Z" fill="${coat}"></path><path d="M212 44 C210 56 222 52 238 50 C234 62 250 70 246 88 C238 96 226 99 214 98Z" fill="#000" fill-opacity=".12"></path>
<path d="M146 316 C146 280 180 272 210 272 C240 272 274 280 274 316 C274 352 244 366 210 366 C176 366 146 352 146 316Z" fill="${C.pink}"></path><path d="M224 272 C250 274 274 284 274 316 C274 352 244 366 214 366 C244 340 248 306 224 272Z" fill="#a5473a" fill-opacity=".2"></path>
<ellipse cx="180" cy="306" rx="9" ry="13" fill="#4a241f" transform="rotate(24 180 306)"></ellipse><ellipse cx="240" cy="306" rx="9" ry="13" fill="#4a241f" transform="rotate(-24 240 306)"></ellipse><path d="M186 344 Q210 354 234 344" fill="none" stroke="#7b3b34" stroke-width="4" stroke-linecap="round"></path>
<ellipse cx="156" cy="196" rx="14" ry="17" fill="#1b1512"></ellipse><ellipse cx="264" cy="196" rx="14" ry="17" fill="#1b1512"></ellipse><circle cx="151" cy="189" r="5" fill="#fff"></circle><circle cx="259" cy="189" r="5" fill="#fff"></circle>
<path d="M138 186 Q154 170 174 184" fill="none" stroke="#1b1512" stroke-width="5" stroke-linecap="round"></path><path d="M246 184 Q266 170 282 186" fill="none" stroke="#1b1512" stroke-width="5" stroke-linecap="round"></path>
<g transform="translate(312 116) rotate(5) scale(.92)"><path d="M38 6 Q50 -3 62 6 L67 30 L88 40 Q96 44 96 53 L96 110 Q96 120 86 120 L14 120 Q4 120 4 110 L4 53 Q4 44 12 40 L33 30Z" fill="${C.tag}"></path><path d="M82 38 L88 40 Q96 44 96 53 L96 110 Q96 120 86 120 L76 120Z" fill="#000" fill-opacity=".12"></path><circle cx="50" cy="17" r="7" fill="${C.ink}"></circle><text x="50" y="70" text-anchor="middle" font-family="'Familjen Grotesk',sans-serif" font-weight="700" font-size="17" fill="${C.ink}">AL</text><text x="50" y="104" text-anchor="middle" font-family="'Familjen Grotesk',sans-serif" font-weight="700" font-size="36" fill="${C.ink}">${n}</text></g></svg>`};
// side calf group, 300x215 box
export const side=(x,y,s,coat,patch,flip,cls='')=>{const i='s'+(++u);return `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><ellipse cx="150" cy="208" rx="120" ry="9" fill="#000" fill-opacity=".18"></ellipse><g class="${cls}"><path d="M62 84 C44 96 48 128 46 156" fill="none" stroke="${coat}" stroke-width="7" stroke-linecap="round"></path><path d="M41 150 h11 l2 22 h-14Z" fill="${coat}"></path>
<path d="M94 134 l20 0 l-4 70 h-13Z M190 134 h18 l-1 70 h-13Z" fill="${coat}"></path><path d="M94 134 l20 0 l-4 70 h-13Z M190 134 h18 l-1 70 h-13Z" fill="#000" fill-opacity=".3"></path><path d="M68 130 l26 0 l-7 75 h-14Z M206 126 h20 l-1 79 h-14Z" fill="${coat}"></path><path d="M73 194 h14 v11 h-14Z M211 194 h14 v11 h-14Z M97 194 h13 v10 h-13Z M194 194 h13 v10 h-13Z" fill="#2a211c"></path>
<clipPath id="${i}"><path d="M60 82 C90 64 190 70 216 76 C238 90 240 128 222 142 C190 156 100 156 72 146 C50 130 48 100 60 82Z"></path></clipPath><g clip-path="url(#${i})"><rect x="40" y="55" width="205" height="110" fill="${coat}"></rect><path d="M100 60 C130 60 150 84 134 106 C118 124 92 112 90 92Z M180 118 C200 104 220 116 216 140 L170 160Z M46 110 C66 106 78 130 66 160 L40 160Z" fill="${patch}"></path><path d="M40 128 C100 144 190 144 245 118 L245 170 L40 170Z" fill="#000" fill-opacity=".16"></path></g>
<path d="M200 78 C222 62 234 42 250 36 C262 34 272 40 278 50 C288 60 297 70 295 79 C291 90 274 90 262 86 C252 100 240 122 226 130Z" fill="${coat}"></path><path d="M256 37 C266 36 274 42 278 50 L290 66 L276 72Z" fill="${patch}"></path><path d="M279 65 C290 64 298 72 295 80 C291 90 278 89 272 86Z" fill="${C.pink}"></path><circle cx="263" cy="55" r="4" fill="#1b1512"></circle><circle cx="288" cy="75" r="2" fill="#4a241f"></circle><path d="M250 44 C236 34 222 38 218 48 C228 58 242 58 252 52Z" fill="${coat}"></path><path d="M250 44 C236 34 222 38 218 48 C228 58 242 58 252 52Z" fill="#000" fill-opacity=".18"></path><path d="M224 50 h13 v17 h-13Z" fill="${C.tag}"></path></g></g>`};
export const scene={
 pasture:(calves='')=>`<rect width="1200" height="640" fill="#bfe2ee"></rect><circle cx="930" cy="120" r="52" fill="#fff3c4"></circle><path d="M0 300 L150 170 L230 230 L380 90 L520 220 L640 150 L790 260 L930 170 L1200 310 V400 H0Z" fill="#9cc3d0"></path><path d="M380 90 L430 136 L398 152 L372 132 L340 128Z M640 150 L678 178 L640 186 L606 170Z M150 170 L182 194 L150 200 L124 194Z" fill="#fff"></path><path d="M0 340 C200 270 420 330 620 300 C840 270 1000 310 1200 290 V460 H0Z" fill="#7fb58c"></path><path d="M0 400 C260 340 560 420 820 370 C1000 340 1120 370 1200 380 V640 H0Z" fill="#4f9a62"></path><path d="M0 500 C300 450 700 540 1200 470 V640 H0Z" fill="#3c8650"></path><path d="M0 398 H1200 M0 424 H1200" stroke="#f4ead6" stroke-width="6"></path><path d="${[...Array(11)].map((_,i)=>`M${i*120+30} 376 v72`).join(' ')}" stroke="#f4ead6" stroke-width="11"></path>${calves}<path d="${[...Array(26)].map((_,i)=>`M${i*48+(i*17%23)} ${612+(i*7%22)} q-5 -20 -11 -25 M${i*48+(i*17%23)} ${612+(i*7%22)} q2 -22 9 -29`).join(' ')}" stroke="#2b6b3e" stroke-width="5" fill="none" stroke-linecap="round"></path>`,
 barn:(calves='')=>`<rect width="1200" height="640" fill="#e6c99a"></rect><path d="M0 0 H1200 V130 L600 40 L0 130Z" fill="#8b5a34"></path><path d="M0 130 L600 40 L1200 130 V150 L600 62 L0 150Z" fill="#6b4125"></path>${[130,440,750,1040].map(x=>`<path d="M${x-70} 180 h150 v110 h-150Z" fill="#cdeaf2"></path><path d="M${x+5} 180 v110 M${x-70} 235 h150" stroke="#8b5a34" stroke-width="8"></path>`).join('')}<path d="M0 400 H1200 V640 H0Z" fill="#d9b266"></path><path d="M0 520 C300 480 800 560 1200 500 V640 H0Z" fill="#c99c4b"></path>${[20,300,600,900,1165].map(x=>`<rect x="${x}" y="100" width="24" height="340" fill="#7a4c2b"></rect>`).join('')}${calves}<path d="M0 560 H1200 M0 600 H1200" stroke="#8d9aa0" stroke-width="9"></path>`,
 feed:(calves='')=>`<rect width="1200" height="640" fill="#cfd9d2"></rect><path d="M0 0 H1200 V90 H0Z" fill="#6f8278"></path><path d="M0 90 H1200 V320 H0Z" fill="#e9efe9"></path><path d="M0 320 H1200 V640 H0Z" fill="#b9b4a5"></path>${[60,340,620,900,1160].map(x=>`<rect x="${x}" y="60" width="20" height="330" fill="#53655b"></rect>`).join('')}${calves}<path d="M0 520 H1200 L1180 612 H20Z" fill="#7d8b83"></path><path d="M0 520 H1200 V538 H0Z" fill="#a5b1aa"></path><path d="M20 520 C120 486 220 512 330 492 C470 474 560 514 700 490 C860 470 1000 512 1180 496 L1190 522 H10Z" fill="#7fa04a"></path>`};
export const svgScene=(k,calves,style='position:absolute;inset:0;width:100%;height:100%',label)=>`<svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" style="${style}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${scene[k](calves)}</svg>`;

// ---- sample herd: [tag, breed, sex, ageDays, gain, place, status, sale, reserved, holdUntilOffset]
const R=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
export const herd=[...Array(30)].map((_,i)=>{const n=401+i+(i>17?3:0);const age=Math.round(45+R()*225);const g=+(0.9+R()*0.35).toFixed(2);let st=0,ho=0;if(i==6){st=2;ho=9}if(i==21){st=2;ho=16}if(i==13||i==25)st=1;return ['0'+n,Math.floor(R()*5),R()>.42?0:1,age,g,Math.floor(R()*3),st,Math.floor(R()*3),[3,9,16,27].includes(i)?1:0,ho]});
const by=(t)=>herd.find(h=>h[0]==t);for(const h of herd)h[8]=['0404','0410','0417','0418','0422','0426','0431'].includes(h[0])?1:0;by('0404')[7]=2;by('0417')[7]=2;by('0402')[3]=232;
herd[11]=['0412',0,0,232,1.12,0,0,2,0,0];
export const DATA=`const RAW=${JSON.stringify(herd)};
const TODAY=new Date(2026,11,22), DAY=86400000;
const BREED=["[[Simental|Simmental|Simmental]]","[[Holshtajn|Holstein|Frisona]]","[[Murrma|Brown Swiss|Bruna alpina]]","[[Limuzin|Limousin|Limousine]]","[[Sharole|Charolais|Charolaise]]"];
const COAT=["#b5602f","#2b2f33","#8a6a4d","#c27a3e","#e6d8bd"], BLAZE=["#fff8ee","#ffffff","#a98a6b","#d59a62","#f6eedd"], FIELD=["#d3eaf1","#ffe08a","#cfe8d6","#d3eaf1","#9cc3d0"];
const SEX=["[[Mashkull|Male|Maschio]]","[[Femër|Female|Femmina]]"], PLACE=["[[Kullota|Pasture|Pascolo]]","[[Stalla|Barn|Stalla]]","[[Zona e ushqimit|Feeding area|Zona mangiatoia]]"];
const SALE=["[[I gjallë|Live|Vivo]]","[[Mish|Meat|Carne]]","[[I gjallë ose mish|Live or meat|Vivo o carne]]"];
const STAT=["[[I shëndetshëm|Healthy|In salute]]","[[Në vëzhgim|Under watch|In osservazione]]","[[Bllokuar për shitje|Blocked from sale|Vendita bloccata]]"], SBG=["#d9f0e0","#ffe8d6","#fbe0e7"], SFG=["#17603a","#9a3f0d","#8a1f3d"];
const MON="[[janar,shkurt,mars,prill,maj,qershor,korrik,gusht,shtator,tetor,nëntor,dhjetor|January,February,March,April,May,June,July,August,September,October,November,December|gennaio,febbraio,marzo,aprile,maggio,giugno,luglio,agosto,settembre,ottobre,novembre,dicembre]]".split(",");
const fmt=(d)=>d.getDate()+" "+MON[d.getMonth()]+" "+d.getFullYear();
const plus=(n)=>new Date(2026,11,22+n);
const HERD=RAW.map((r)=>({tag:r[0],b:r[1],breed:BREED[r[1]],coat:COAT[r[1]],blaze:BLAZE[r[1]],field:FIELD[r[1]],sex:SEX[r[2]],age:r[3],months:Math.floor(r[3]/30.4),gain:r[4],w:Math.round(40+r[3]*r[4]),place:PLACE[r[5]],p:r[5],st:r[6],stat:STAT[r[6]],sbg:SBG[r[6]],sfg:SFG[r[6]],s:r[7],sale:SALE[r[7]],res:!!r[8],hold:r[9]}));
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
`;
const NAV=[['Vicat','[[Vicat|Calves|Vitelli]]'],['Kamera','[[Kamera live|Live camera|Diretta]]'],['Pasaporta','[[Matrikulli|Ear tag|Marca auricolare]]'],['Planifiko','[[Për sallat|For venues|Per le sale]]'],['RrethNesh','[[Rreth nesh|About us|Chi siamo]]'],['Kontakt','[[Kontakt|Contact|Contatti]]']];
export const logo=(fg=C.ink)=>`<svg width="30" viewBox="0 0 100 124" style="flex:none;display:block" aria-hidden="true"><path d="M38 6 Q50 -3 62 6 L67 30 L88 40 Q96 44 96 53 L96 110 Q96 120 86 120 L14 120 Q4 120 4 110 L4 53 Q4 44 12 40 L33 30Z" fill="${C.tag}"></path><circle cx="50" cy="17" r="7" fill="${C.ink}"></circle><path d="M32 54 h20 q17 0 17 14 q0 8 -8 12 q11 3 11 14 q0 16 -19 16 h-21Z M44 64 v12 h7 q6 0 6 -6 q0 -6 -6 -6Z M44 86 v14 h8 q8 0 8 -7 q0 -7 -8 -7Z" fill="${C.ink}" fill-rule="evenodd"></path></svg><span style="font-family:'Familjen Grotesk',sans-serif;font-weight:700;font-size:23px;letter-spacing:-0.02em;color:${fg}">BushiFarm</span>`;
export const langs=(stem,fg,on,onfg)=>`<div style="display:flex;gap:2px" aria-label="[[Gjuha|Language|Lingua]]">${['sq','en','it'].map(l=>`<a href="@${stem}:${l}@" hreflang="${l}" style="min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center;border-radius:10px;font-weight:600;font-size:15px;text-decoration:none;%%${l}:background:${on};color:${onfg}|color:${fg}%%">${l.toUpperCase()}</a>`).join('')}</div>`;
export const header=(stem)=>`<header style="background:#fff;border-bottom:1px solid ${C.line};padding:12px clamp(16px,5vw,72px)"><div style="max-width:1240px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px">
<a href="@Main@" style="display:flex;align-items:center;gap:10px;text-decoration:none;min-height:44px">${logo()}</a>
<nav class="nav" style="display:flex;gap:4px;flex:1 1 auto;justify-content:center;min-width:0">${NAV.map(([f,t])=>`<a href="@${f}@" ${f==stem?'aria-current="page"':''} style="display:flex;align-items:center;min-height:44px;padding:0 11px;border-radius:10px;font-size:15px;font-weight:600;white-space:nowrap;text-decoration:none;color:${C.ink};${f==stem?`background:${C.okbg}`:''}">${t}</a>`).join('')}</nav>
${langs(stem,C.ink,C.ink,'#fff')}</div></header>`;
export const footer=(stem)=>`<footer style="background:${C.deep};color:#fff;padding:56px clamp(16px,5vw,72px) 32px"><div style="${wrap};display:flex;flex-direction:column;gap:36px"><div style="${grid(220,32)}">
<div style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center;gap:10px">${logo('#fff')}</div><p style="margin:0;color:#d3e5da;max-width:34ch">[[Vica të rritur me kujdes në Shqipëri, për salla dasmash, restorante dhe evente.|Calves raised in Albania for wedding venues, restaurants and events.|Vitelli allevati in Albania per sale matrimoni, ristoranti ed eventi.]]</p></div>
<nav style="display:flex;flex-direction:column;align-items:flex-start">${NAV.slice(0,4).map(([f,t])=>`<a href="@${f}@" style="color:#fff;text-decoration:none;min-height:40px;display:flex;align-items:center">${t}</a>`).join('')}</nav>
<nav style="display:flex;flex-direction:column;align-items:flex-start">${NAV.slice(4).map(([f,t])=>`<a href="@${f}@" style="color:#fff;text-decoration:none;min-height:40px;display:flex;align-items:center">${t}</a>`).join('')}<a href="@Admin@" style="color:#fff;text-decoration:none;min-height:40px;display:flex;align-items:center">[[Hyrja e stafit|Staff login|Accesso staff]]</a></nav>
<div style="display:flex;flex-direction:column;gap:8px"><span>[[[Telefoni juaj]|[Your phone]|[Il vostro telefono]]]</span><span>[[[Email-i juaj]|[Your email]|[La vostra email]]]</span><span>[[[Adresa e fermës]|[Farm address]|[Indirizzo della fattoria]]]</span></div></div>
<p style="margin:0;padding-top:20px;border-top:1px solid #35644f;font-size:14px;color:#d3e5da">[[Maketë dizajni. Vicat, peshat dhe datat janë shembuj.|Design mockup. Calves, weights and dates are samples.|Bozza di design. Vitelli, pesi e date sono esempi.]]</p></div></footer>`;
export const statusChip='<span style="display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:99px;font-size:14px;font-weight:600;background:{{c.sbg}};color:{{c.sfg}}"><span style="width:8px;height:8px;border-radius:50%;background:{{c.sfg}}"></span>{{c.stat}}</span>';
export const calfCard=()=>`<a href="@Pasaporta@" onClick="{{c.open}}" style="display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:#fff;border:1px solid ${C.line};text-decoration:none;color:${C.ink}"><div style="background:{{c.field}};padding:18px 18px 0;height:210px;box-sizing:border-box;display:flex;justify-content:center;align-items:flex-end;overflow:hidden">${head({coat:'{{c.coat}}',blaze:'{{c.blaze}}',n:'{{c.tag}}',style:'height:192px;display:block'})}</div>
<div style="padding:18px;display:flex;flex-direction:column;gap:12px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><span style="${h3}">{{c.breed}}</span><span style="${h3}">{{c.w}} kg</span></div><span style="font-size:15px;color:${C.mute}">{{c.sex}}, {{c.months}} [[muaj|months|mesi]]. {{c.sale}}.</span><div style="display:flex;flex-wrap:wrap;gap:8px">${statusChip}<sc-if value="{{c.res}}" hint-placeholder-val="{{false}}"><span style="padding:5px 11px;border-radius:99px;font-size:14px;font-weight:600;background:${C.ink};color:#fff">[[I rezervuar|Reserved|Prenotato]]</span></sc-if></div></div></a>`;
export const page=(title,body,script,h,w=1440,css='')=>({title,h,w,src:`<!doctype html>
<html lang="%LANG%">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@600;700&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
body{margin:0}
a{color:${C.deep}}a:hover{color:${C.grass}}
:focus-visible{outline:3px solid #1f6fd6;outline-offset:2px}
@media(max-width:1180px){.nav{order:9;flex-basis:100%!important;justify-content:flex-start!important;flex-wrap:wrap}}
@media(max-width:820px){.anav{flex-direction:row!important;flex-wrap:wrap}.ed{order:-1}}
@keyframes graze{from{transform:translateY(0)}50%{transform:translateY(3px)}to{transform:translateY(0)}}
.g1{animation:graze 3.4s ease-in-out infinite}.g2{animation:graze 4.6s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){.g1,.g2{animation:none}}
${css}
</style>
</helmet>
<div style="font-family:'Instrument Sans','Segoe UI',sans-serif;font-size:17px;line-height:1.5;color:${C.ink};background:#fff;overflow-x:clip">
${body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
${script}
</script>
</body>
</html>`});

const ANAV=[['Admin','[[Përmbledhje|Overview|Panoramica]]'],['AdminVicat','[[Vicat|Calves|Vitelli]]'],['AdminKerkesat','[[Kërkesat|Requests|Richieste]]'],['AdminKamerat','[[Kamerat dhe faqja|Cameras and site|Telecamere e sito]]']];
export const adm=(stem,title,sub,main,right='')=>`<div style="display:flex;flex-wrap:wrap;min-height:900px;background:${C.soft}"><aside style="flex:1 1 240px;background:${C.deep};padding:24px 16px;box-sizing:border-box;display:flex;flex-direction:column;gap:20px"><a href="@Main@" style="display:flex;align-items:center;gap:10px;text-decoration:none;padding:0 10px;min-height:44px">${logo('#fff')}</a><nav class="anav" style="display:flex;flex-direction:column;gap:4px">${ANAV.map(([f,t])=>`<a href="@${f}@" ${f==stem?'aria-current="page"':''} style="min-height:48px;display:flex;align-items:center;padding:0 14px;border-radius:12px;text-decoration:none;font-weight:600;font-size:16px;${f==stem?`background:${C.tag};color:${C.ink}`:'color:#fff'}">${t}</a>`).join('')}</nav>${langs(stem,'#fff','#fff',C.ink)}<a href="@Main@" style="color:#d3e5da;padding:0 14px;min-height:44px;display:flex;align-items:center;font-size:15px">[[Shiko faqen publike|View public site|Vedi il sito pubblico]]</a></aside>
<main style="flex:999 1 560px;min-width:0;padding:clamp(20px,3vw,40px);box-sizing:border-box;display:flex;flex-direction:column;gap:24px"><div style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:end;justify-content:space-between"><div style="min-width:0"><h1 style="${H1};font-size:clamp(30px,3vw,42px)">${title}</h1><p style="margin:6px 0 0;color:${C.mute}">${sub}</p></div>${right}</div>${main}</main></div>`;
export const card='background:#fff;border-radius:20px;padding:clamp(18px,2vw,26px);box-sizing:border-box;min-width:0';
export const pill='min-height:44px;padding:0 16px;border-radius:99px;font:inherit;font-size:15px;font-weight:600;cursor:pointer;border:1.5px solid';
