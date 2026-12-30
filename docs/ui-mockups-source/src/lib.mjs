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
// foto reale nga ../images/foto; build.mjs e kthen foto/<emri>.jpg në adresën e duhur. alt bosh = zbukurim
export const photo=(n,alt='',style='position:absolute;inset:0',pos='50% 50%')=>`<img src="${n.startsWith('{{')?n:`foto/${n}.jpg`}" alt="${alt}" style="${style};width:100%;height:100%;object-fit:cover;object-position:${pos};display:block">`;
// matrikulli i vicit mbi foton e tij
export const badge=(n,w=54,at='left:14px;bottom:14px')=>`<div style="position:absolute;${at};filter:drop-shadow(0 3px 8px #0006)">${tag(n,w)}</div>`;
// kamerat: foto, përshkrimi dhe pozicioni i çdo matrikulli në foto (x%, y%)
export const CAM={
 pasture:['kullota','[[Tre vica në kullotë|Three calves on pasture|Tre vitelli al pascolo]]',[['0412',74,12],['0407',49,12],['0414',32,58]]],
 barn:['stalla','[[Vica të shtrirë në stallë|Calves resting in the barn|Vitelli a riposo nella stalla]]',[['0413',56,45],['0429',90,70]]],
 feed:['ushqimi','[[Vica duke ngrënë në ushqyese|Calves eating at the feed rail|Vitelli alla mangiatoia]]',[['0411',45,33],['0415',84,31],['0406',64,28]]]};

// ---- sample herd: [tag, breed, sex, ageDays, gain, place, status, sale, reserved, holdUntilOffset]
const R=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
export const herd=[...Array(30)].map((_,i)=>{const n=401+i+(i>17?3:0);const age=Math.round(45+R()*225);const g=+(0.9+R()*0.35).toFixed(2);let st=0,ho=0;if(i==6){st=2;ho=9}if(i==21){st=2;ho=16}if(i==13||i==25)st=1;return ['0'+n,Math.floor(R()*5),R()>.42?0:1,age,g,Math.floor(R()*3),st,Math.floor(R()*3),[3,9,16,27].includes(i)?1:0,ho]});
const by=(t)=>herd.find(h=>h[0]==t);for(const h of herd)h[8]=['0404','0410','0417','0418','0422','0426','0431'].includes(h[0])?1:0;by('0404')[7]=2;by('0417')[7]=2;by('0402')[3]=232;
herd[11]=['0412',0,0,232,1.12,0,0,2,0,0];
const BREEDS=['simental-1','simental-2','simental-3','simental-4','simental-5','holshtajn-1','holshtajn-2','holshtajn-3','murrma-1','murrma-2','limuzin-1','limuzin-2','sharole-1','sharole-2','sharole-3'];
export const DATA=`const RAW=${JSON.stringify(herd)};
const FOTO=${JSON.stringify(Object.fromEntries(BREEDS.map(n=>[n,`foto/${n}.jpg`])))};
const TODAY=new Date(2026,11,22), DAY=86400000;
const BREED=["[[Simental|Simmental|Simmental]]","[[Holshtajn|Holstein|Frisona]]","[[Murrma|Brown Swiss|Bruna alpina]]","[[Limuzin|Limousin|Limousine]]","[[Sharole|Charolais|Charolaise]]"];
const PHOTO=[["simental-1","simental-2","simental-3","simental-4","simental-5"],["holshtajn-1","holshtajn-2","holshtajn-3"],["murrma-1","murrma-2"],["limuzin-1","limuzin-2"],["sharole-1","sharole-2","sharole-3"]].map((g)=>g.map((n)=>FOTO[n])), FIELD=["#d3eaf1","#ffe08a","#cfe8d6","#d3eaf1","#9cc3d0"];
const SEX=["[[Mashkull|Male|Maschio]]","[[Femër|Female|Femmina]]"], PLACE=["[[Kullota|Pasture|Pascolo]]","[[Stalla|Barn|Stalla]]","[[Zona e ushqimit|Feeding area|Zona mangiatoia]]"];
const SALE=["[[I gjallë|Live|Vivo]]","[[Mish|Meat|Carne]]","[[I gjallë ose mish|Live or meat|Vivo o carne]]"];
const STAT=["[[I shëndetshëm|Healthy|In salute]]","[[Në vëzhgim|Under watch|In osservazione]]","[[Bllokuar për shitje|Blocked from sale|Vendita bloccata]]"], SBG=["#d9f0e0","#ffe8d6","#fbe0e7"], SFG=["#17603a","#9a3f0d","#8a1f3d"];
const MON="[[janar,shkurt,mars,prill,maj,qershor,korrik,gusht,shtator,tetor,nëntor,dhjetor|January,February,March,April,May,June,July,August,September,October,November,December|gennaio,febbraio,marzo,aprile,maggio,giugno,luglio,agosto,settembre,ottobre,novembre,dicembre]]".split(",");
const fmt=(d)=>d.getDate()+" "+MON[d.getMonth()]+" "+d.getFullYear();
const plus=(n)=>new Date(2026,11,22+n);
const SEEN=[0,0,0,0,0], pic=(r)=>{const g=PHOTO[r[1]];return r[0]==="0412"?g[0]:g[++SEEN[r[1]]%g.length]};
const HERD=RAW.map((r)=>({tag:r[0],b:r[1],breed:BREED[r[1]],photo:pic(r),field:FIELD[r[1]],sex:SEX[r[2]],age:r[3],months:Math.floor(r[3]/30.4),gain:r[4],w:Math.round(40+r[3]*r[4]),place:PLACE[r[5]],p:r[5],st:r[6],stat:STAT[r[6]],sbg:SBG[r[6]],sfg:SFG[r[6]],s:r[7],sale:SALE[r[7]],res:!!r[8],hold:r[9]}));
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
<p style="margin:0;padding-top:20px;border-top:1px solid #35644f;font-size:14px;color:#d3e5da">[[Maketë dizajni. Vicat, peshat dhe datat janë shembuj. Fotot janë shembuj nga Unsplash, jo nga ferma.|Design mockup. Calves, weights and dates are samples. Photos are examples from Unsplash, not from the farm.|Bozza di design. Vitelli, pesi e date sono esempi. Le foto sono esempi da Unsplash, non della fattoria.]]</p></div></footer>`;
export const statusChip='<span style="display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:99px;font-size:14px;font-weight:600;background:{{c.sbg}};color:{{c.sfg}}"><span style="width:8px;height:8px;border-radius:50%;background:{{c.sfg}}"></span>{{c.stat}}</span>';
export const calfCard=()=>`<a href="@Pasaporta@" onClick="{{c.open}}" style="display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:#fff;border:1px solid ${C.line};text-decoration:none;color:${C.ink}"><div style="position:relative;background:{{c.field}};height:230px">${photo('{{c.photo}}','[[Vic|Calf|Vitello]] {{c.breed}}',undefined,'50% 30%')}${badge('{{c.tag}}')}</div>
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
