// Recorre cada sala con la física real y avisa de lo que no se puede alcanzar.
// Uso: node pruebas/recorrido.js [salas]   (necesita playwright)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));
await p.addInitScript(()=>{const k='duelo-opciones';localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)||'{}'),pintura:0}))}); await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(500);
const run=(id,x,y,ab,torpe)=>p.evaluate(([id,x,y,ab,torpe])=>{window.QA=1;Object.assign(SALTO,torpe?{v:6.2,v2:5.5,run:1.9,coy:1,ayuda:false}:{v:7,v2:6.3,run:2.3,coy:10,ayuda:true});UI.close();G.state='test';const S=newSave();S.ab=ab;if(ab.roto)S.flags['roto:osario']=1;G.S=S;G.cache={};G.pl=new Player();const o=bakeRoom;window.__b=1;G.room=buildRoom(id);const R=G.room;if(ab.roto)R.tiles=R.tiles.map(v=>v===5?0:v);R.x=ROOMS[id].x;G.ents=[];G.shots=[];G.rings=[];G.t=1;const P=G.pl;
 let spiked=false;P.spike=function(){spiked=true};const fx=Snd.fx;Snd.fx=()=>{};G.dust=()=>{};G.part=()=>{};
 const A=[{right:1},{left:1},{},{right:1,jump:1},{left:1,jump:1},{jump:1},{up:1},{down:1}];
 const snapS=()=>[P.x,P.y,P.vx,P.vy,P.g,P.coy,P.dj,P.st,P.t,P.face],set=s=>{[P.x,P.y,P.vx,P.vy,P.g,P.coy,P.dj,P.st,P.t,P.face]=s;P.tr=null;P.inv=0;P.hp=100;P.cd=0};
 const key=()=>[P.x/8|0,P.y/8|0,Math.round(P.vy/2.5),Math.sign(Math.round(P.vx)),P.g?1:0,P.dj?1:0,P.st=='climb'?1:0].join();
 set([x*16,y*16,0,0,true,SALTO.coy,!!ab.tacon,'idle',0,1]);const seen=new Set([key()]),q=[snapS()],cells=new Set(),ex=new Set();let h=0;
 while(h<q.length&&h<260000){const s=q[h++];for(const a of A)for(const press of a.jump?[1,0]:[0]){set(s);In.h={...a};In.p={};if(press)In.p.jump=8;spiked=false;let ok=true;for(let i=0;i<7&&ok;i++){G.t=1;P.update();if(spiked||P.y>R.h*16+60)ok=false;const px=P.x,py=P.y-16;for(const e of R.x)if(px>=e[0]*16-1&&px<=(e[0]+e[2])*16+1&&py>=e[1]*16&&py<=(e[1]+e[3])*16)ex.add(e[4]);if(P.g)cells.add((P.x/16|0)+','+Math.round(P.y/16));}if(!ok)continue;const k=key();if(!seen.has(k)){seen.add(k);q.push(snapS())}}}
 const near=(X,Y)=>{for(let d=-2;d<=2;d++)if(cells.has((X+d|0)+','+Y))return true;return false};Snd.fx=fx;
 return{id,ex:[...ex],no:R.e.filter(e=>!FO[e[0]]&&!near(e[1],e[2])).map(e=>e[0]+(e[3]?':'+e[3]:'')+'@'+e[1])};},[id,x,y,ab,torpe]);
// Orden de la historia: [sala, x, y, habilidades, salidas obligatorias, lo que debe quedar fuera de alcance]
const N={},D={tacon:1},DR={tacon:1,roto:1};
const CASOS=[['camino',5,15,N,['plaza'],[]],['camino',5,15,D,['plaza','salinas'],[]],
['salinas',107,15,D,['camino','aljibe'],[]],['salinas',2,15,D,['camino','aljibe'],[]],['aljibe',81,24,D,['salinas','boda'],[]],['aljibe',2,24,D,['salinas','boda'],[]],['boda',33,15,D,['aljibe'],[]],
['plaza',2,20,N,['camino','calle','osario'],['item:dolor@17']],['plaza',2,20,D,['calle','osario'],[]],
['calle',2,22,N,['plaza','ermita'],['item:cuenta:diente@65']],['calle',89,22,N,['plaza'],['item:cuenta:diente@65']],['calle',2,22,D,['ermita'],[]],['ermita',2,15,N,['calle'],[]],['ermita',2,15,D,['calle','camposanto'],[]],['camposanto',2,15,D,['ermita','convento'],[]],['camposanto',93,15,D,['ermita','convento'],[]],['convento',2,22,D,['camposanto','capilla'],[]],['convento',81,22,D,['camposanto','capilla'],[]],['capilla',2,15,D,['convento'],[]],
['osario',38,5,N,['plaza','cripta'],['item:cuenta:acacia@5']],['osario',38,5,DR,['plaza','cripta','luto'],[]],['osario',80,32,D,['plaza'],[]],['cripta',2,15,D,['osario'],[]],['cripta',60,15,D,['osario'],[]],['luto',6,5,D,['osario'],[]],
['nave',4,22,D,['torre'],[]],['nave',93,22,D,['torre'],[]],['torre',2,66,D,['nave'],[]],['torre',20,12,D,['nave'],[]],
['arrabal',5,15,D,['solar'],[]],['arrabal',93,15,D,['solar'],[]],['solar',2,15,D,['arrabal','erial'],[]],['erial',2,15,D,['solar','zarzal'],[]],['erial',103,15,D,['solar','zarzal'],[]],['zarzal',2,15,D,['erial','umbral'],[]],['umbral',2,15,D,['zarzal','ahorcados'],[]],['ahorcados',2,15,D,['umbral'],[]]];
// Cada caso se juega dos veces: con el salto real (nada debe alcanzarse antes de tiempo)
// y con una jugadora torpe, que salta y corre menos y no tiene ayudas (nada debe quedar fuera).
// Con «recuerdos i/n» recorre la parte i de n de las 247 salas de los trece nombres, sin doble salto y con la jugadora torpe.
let casos=CASOS.filter(c=>!process.argv[2]||process.argv.slice(2).includes(c[0]));const rec=process.argv[2]==='recuerdos';
if(rec){const [i,n]=(process.argv[3]||'0/1').split('/').map(Number);casos=(await p.evaluate(()=>Object.entries(ROOMS).filter(([,r])=>r.mem).map(([k,r])=>[k,2,r.ent||15,{},r.x.map(e=>e[4]).filter(Boolean),[]]))).filter((_,j)=>j%n===i)}
let mal=0;for(const [id,x,y,ab,sal,fuera] of casos)for(const torpe of rec?[true]:[false,true]){const r=await run(id,x,y,ab,torpe),f=sal.filter(q=>!r.ex.includes(q)),n=r.no.filter(q=>!fuera.includes(q)),l=torpe?[]:fuera.filter(q=>!r.no.includes(q)),ok=!f.length&&!n.length&&!l.length;if(!ok)mal++;if(!ok||!rec)console.log(ok?'BIEN ':'MAL  ',torpe?'torpe':'real ',id,x+','+y,JSON.stringify(ab),f.length?'salidas inaccesibles: '+f:'',n.length?'fuera de alcance: '+n:'',l.length?'accesible antes de tiempo: '+l:'');}
if(rec)console.log(`${casos.length} salas de recuerdo, ${mal} con problemas`);await b.close();process.exit(mal?1:0)})()
