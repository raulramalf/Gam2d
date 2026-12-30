// Recorre cada sala con la física real y avisa de lo que no se puede alcanzar.
// Uso: node pruebas/recorrido.js   (necesita playwright)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(500);
const run=(id,x,y,ab)=>p.evaluate(([id,x,y,ab])=>{window.QA=1;UI.close();G.state='test';const S=newSave();S.ab=ab;if(ab.roto)S.flags['roto:osario']=1;G.S=S;G.cache={};G.pl=new Player();const o=bakeRoom;window.__b=1;G.room=buildRoom(id);const R=G.room;if(ab.roto)R.tiles=R.tiles.map(v=>v===5?0:v);R.x=ROOMS[id].x;G.ents=[];G.shots=[];G.rings=[];G.t=1;const P=G.pl;
 let spiked=false;P.spike=function(){spiked=true};const fx=Snd.fx;Snd.fx=()=>{};G.dust=()=>{};G.part=()=>{};
 const A=[{right:1},{left:1},{},{right:1,jump:1},{left:1,jump:1},{jump:1},{up:1},{down:1}];
 const snapS=()=>[P.x,P.y,P.vx,P.vy,P.g,P.coy,P.dj,P.st,P.t,P.face],set=s=>{[P.x,P.y,P.vx,P.vy,P.g,P.coy,P.dj,P.st,P.t,P.face]=s;P.tr=null;P.inv=0;P.hp=100;P.cd=0};
 const key=()=>[P.x/8|0,P.y/8|0,Math.round(P.vy/2.5),Math.sign(Math.round(P.vx)),P.g?1:0,P.dj?1:0,P.st=='climb'?1:0].join();
 set([x*16,y*16,0,0,true,7,!!ab.tacon,'idle',0,1]);const seen=new Set([key()]),q=[snapS()],cells=new Set(),ex=new Set();let h=0;
 while(h<q.length&&h<260000){const s=q[h++];for(const a of A)for(const press of a.jump?[1,0]:[0]){set(s);In.h={...a};In.p={};if(press)In.p.jump=8;spiked=false;let ok=true;for(let i=0;i<7&&ok;i++){G.t=1;P.update();if(spiked||P.y>R.h*16+60)ok=false;const px=P.x,py=P.y-16;for(const e of R.x)if(px>=e[0]*16-1&&px<=(e[0]+e[2])*16+1&&py>=e[1]*16&&py<=(e[1]+e[3])*16)ex.add(e[4]);if(P.g)cells.add((P.x/16|0)+','+Math.round(P.y/16));}if(!ok)continue;const k=key();if(!seen.has(k)){seen.add(k);q.push(snapS())}}}
 const near=(X,Y)=>{for(let d=-2;d<=2;d++)if(cells.has((X+d|0)+','+Y))return true;return false};Snd.fx=fx;
 return id+' '+JSON.stringify(ab)+' estados '+q.length+' | salidas: '+[...ex]+' de '+R.x.map(e=>e[4])+' | NO alcanza: '+(R.e.filter(e=>!FO[e[0]]&&!near(e[1],e[2])).map(e=>e[0]+'@'+e[1]+','+e[2]+(e[3]?':'+e[3]:'')).join(' ')||'nada');},[id,x,y,ab]);
const N={},D={tacon:1},DR={tacon:1,roto:1};
for(const a of [['camino',5,15,N],['plaza',2,20,N],['plaza',2,20,D],['calle',2,22,N],['calle',2,22,D],['calle',89,22,N],['ermita',2,15,N],['osario',38,5,N],['osario',38,5,D],['osario',38,5,DR],['cripta',2,15,N],['cripta',2,15,D],['cripta',60,15,D],['luto',6,5,D],['nave',4,22,D],['torre',2,66,D],['torre',20,12,D]])console.log(await run(...a));
await b.close()})()
