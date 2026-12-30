import fs from 'fs';
const names=['Main','Vicat','Pasaporta','Kamera','Planifiko','RrethNesh','Kontakt','Admin','AdminVicat','AdminKerkesat','AdminKamerat'].filter(n=>fs.existsSync(`src/${n}.mjs`));
const L=['sq','en','it'],P=['Shqip','English','Italiano'],heights=fs.existsSync('heights.json')?JSON.parse(fs.readFileSync('heights.json')):{};
const file=(n,l)=>n+(l=='sq'?'':'-'+l)+'.dc.html';
const tr=(s,l)=>{const i=L.indexOf(l);return s.replace(/\[\[((?:\[[^\]]*\]|[^\[\]])*)\]\]/g,(m,t)=>{const p=t.split('|');if(p.length!=3)throw Error('i18n '+m);return p[i]}).replace(/%%(\w\w):([^|%]*)\|([^%]*)%%/g,(m,k,a,b)=>k==l?a:b).replace(/@(\w+):(\w\w)@/g,(m,n,k)=>file(n,k)).replace(/@(\w+)@/g,(m,n)=>file(n,l)).replace('%LANG%',l)};
// adresat e fotove: lokalisht foto/<emri>.jpg, në maketën online adresat nga fotot.json (node build.mjs online)
const blob=process.argv[2]=='online'?JSON.parse(fs.readFileSync('fotot.json')):null;
const pics=s=>blob?s.replace(/foto\/([\w-]+)\.jpg/g,(m,n)=>{if(!blob[n])throw Error('foto '+n);return blob[n]}):s;
fs.mkdirSync('root/project',{recursive:true});if(!blob)fs.cpSync('../images/foto','root/project/foto',{recursive:true});
const idx={v:3,createdOnFiles:{v:1,at:'2026-12-22T09:30:00Z'},title:'BushiFarm UI mockups',launch:{view:'canvas'},pages:P.map((name,i)=>({id:L[i],name})),boards:{},order:[],notes:{},designSystems:[]};
const pub=names.filter(n=>!n.startsWith('Admin')),adm=names.filter(n=>n.startsWith('Admin'));
for(const l of L){let y=0;
 for(const [row,ttl] of [[pub,'[[Faqja publike|Public website|Sito pubblico]]'],[adm,'[[Paneli i administrimit|Admin panel|Pannello di gestione]]']]){let x=0,mh=0;if(!row.length)continue;
  idx.notes[(row==pub?'pub':'adm')+l]={x:0,y:y-300,text:tr(ttl,l),kind:'title1',maxW:1840,page:l};
  for(const n of row){const d=(await import(`./src/${n}.mjs`)).default;const h=heights[file(n,l)]||d.h;const f=file(n,l);
   fs.writeFileSync('root/project/'+f,pics(tr(d.src,l)).replace(/"height":\d+\}\}/,`"height":${h}}}`));
   idx.boards[f]={x,y,w:d.w,h,title:tr(d.title,l),page:l,expand:'fill',is_interactive:true};idx.order.push(f);x+=d.w+80;mh=Math.max(mh,h)}
  y+=mh+500}}
fs.writeFileSync('root/project/canvas.json',JSON.stringify(idx,null,1));
console.log(names.length,Object.keys(idx.boards).length);
for(const f of fs.readdirSync('root/project'))if(f!='foto'&&f!='support.js')if(/\[\[[^"]|%%|undefined|@[A-Z]\w+@/.test(fs.readFileSync('root/project/'+f,'utf8')))console.log('LEFT',f);
