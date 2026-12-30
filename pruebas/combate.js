// Golpes justos: compara cada caja de daño con lo dibujado y prueba botones adelantados, votos y enemigos del camposanto.
// Uso: node pruebas/combate.js   (necesita playwright y las imágenes por http para poder leer sus píxeles)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'..');
const TIPO={'.html':'text/html','.js':'text/javascript','.png':'image/png'};
const srv=http.createServer((q,r)=>{const f=path.join(R,path.normalize(q.url==='/'?'/index.html':q.url.split('?')[0]));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':TIPO[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,'127.0.0.1',async()=>{const b=await chromium.launch(),p=await b.newPage();let mal=0;p.on('pageerror',e=>{mal++;console.log('ERR',e.stack.slice(0,500))});
await p.addInitScript(()=>{const k='duelo-opciones';localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)||'{}'),pintura:0}))}); await p.goto('http://127.0.0.1:'+srv.address().port+'/');await p.waitForTimeout(900);
const r=await p.evaluate(()=>{window.QA=1;UI.close();const o={},S=newSave();G.start(S);UI.banner=UI.carta=()=>{};const run=(n,f)=>{for(let i=0;i<n;i++){f&&f(i);G.ui=false;G.step()}},P=()=>G.pl;
 const sala=(v='dolida')=>{S.voto=v;G.enter('plaza',46,20,1);G.fadeV=G.fadeD=0;In.clear();G.stop=0;G.slow=0;G.shots=[];G.ents=G.ents.filter(e=>!e.foe);P().reset();run(12);P().inv=0};
 const pon=(k,dx,X)=>{const e=new Foe(k,P().x+dx,P().y);e.awake=true;e.face=-Math.sign(dx);G.ents.push(e);return e};
 const ancho=(sk,an,a,z,s=1)=>{let m=-99;for(let t=a;t<=z;t+=.04){const f=frame(sk,an,t),d=f.c.getContext('2d').getImageData(0,0,f.c.width,f.c.height),k=f.c.width/f.w;for(let x=f.c.width-1;x>=0;x--){let n=0;for(let y=0;y<f.c.height;y++)if(d.data[(y*f.c.width+x)*4+3]>128)n++;if(n>1){m=Math.max(m,x/k-f.ox);break}}}return m*s};
 // alcance: la caja llega a donde llega el arma, ni se queda corta ni golpea el aire
 for(const k in FO){const D=FO[k];if(!D.box)continue;const w=ancho(D.sk||k,'atk',.14,D.larga?.7:.5,D.scale||1),c=D.box[0]+D.box[2];o['alcance '+k]=[Math.abs(c-w)<=12,`caja ${c} dibujo ${Math.round(w)}`]}
 for(const v in VOTOS){if(VOTOS[v].giro){sala(v);const L=pon('costal',-30),R=pon('costal',30);L.st=R.st='stun';L.stT=R.stT=900;P().set('atk1');run(20);o['hiere a los dos lados']=[L.hp<L.mhp&&R.hp<R.mhp];continue}for(const an of ['atk1','atk2','atk3']){sala(v);P().set(an);let c=0;run(40,()=>{if(P().st===an&&P().caja&&G.t-P().caja.t<2)c=Math.max(c,P().caja.b[0]+P().caja.b[2]-P().x)});const w=ancho(VOTOS[v].sk,an,.37,.66);o[`alcance ${v} ${an}`]=[Math.abs(c-w)<=14,`caja ${Math.round(c)} dibujo ${Math.round(w)}`]}}
 // cada enemigo hace daño a quien se queda quieta, y se le puede golpear a la cabeza saltando
 for(const k in FO){if(FO[k].boss||k==='beata')continue;sala();const e=pon(k,80);let h=0;run(900,()=>{if(P().hp<P().mhp)h=1;P().hp=P().mhp;P().inv=Math.min(P().inv,0)});o['daña '+k]=[h||k==='tambor'];sala();const f=pon(k,30);f.st='stun';f.stT=900;f.D={...f.D,poise:1e9,guard:0};const b=f.box,hp=f.hp;P().strike([b[0],b[1],b[2],8],5,0);o['cabeza '+k]=[f.hp<hp,'alto '+Math.round(b[3])]}
 // botones adelantados: se guardan mientras la acción no se puede hacer
 sala();P().set('dodge');run(22);In.down('atk');run(1);In.up('atk');run(8);o['atacar al final de rodar']=[P().st==='atk1',P().st];
 sala();run(1);In.down('jump');run(6);In.up('jump');let vis={};run(60,i=>{if(P().vy>0&&P().y>G.pl.safe[1]-14&&!vis.p){In.down('dodge');vis.p=1}else In.up('dodge');vis[P().st]=1});o['rodar pedido en el aire']=[vis.dodge,Object.keys(vis).join()];
 for(const [k,an,c] of [['madre','atk',66],['campanero','atk',130],['campanero','atk2',130],['novia','atk',92],['hidalgo','atk',108],['hidalgo','atk2',108],['zarza','atk',66],['encina','atk',84]]){const D=FO[k],w=ancho(D.sk||k,an,.14,.4,D.scale);o['alcance '+k+' '+an]=[Math.abs(c-w)<=14,`caja ${c} dibujo ${Math.round(w)}`]}
 sala();P().caja=null;In.down('atk');run(1);In.up('atk');let q=0;run(12,i=>{if(P().caja&&!q)q=i+1});o['el tajo sale pronto']=[q>0&&q<=8,q+' cuadros'];
 sala();P().inv=0;P().set('dodge');run(4);P().du=10;const du=10;P().hit(10,P().x+20,{src:pon('cirial',40)});o['esquiva perfecta']=[P().du>du&&P().hp===P().mhp];
 sala('saetera');P().du=30;P().set('cast');run(20);o['abanico de saetas']=[G.shots.length===3&&P().du>=14,G.shots.length];
 sala('tornera');P().hp=40;pon('costal',34);P().strike([P().x,P().y-50,60,50],5,0);o['navaja cura']=[P().hp>40];
 sala('penitente');P().set('atk1');run(2);P().hit(12,P().x+20,{});o['aguante']=[P().st==='atk1'&&P().hp<P().mhp];
 // cada clase tiene su tajo cargado y su plegaria, y los dos hieren
 for(const v in VOTOS){for(const st of ['tajo','cast']){sala(v);P().du=60;const e=pon('costal',62);e.D={...e.D,sp:0,rng:0,see:0};e.hp=e.mhp=900;P().set(st);run(130,()=>{P().inv=9});o[`${st} de ${v}`]=[e.hp<880&&P().st==='idle',Math.round(900-e.hp)+' de daño, '+P().st]}}
 // los jefes de la soga usan todos sus ataques
 for(const [r,k,l] of [['ermita','madre',['dagas','barrido','lluvia','suelo','rugir']],['solar','hidalgo',['tajo','aspa','guardia','salto','lunas','rugir']],['zarzal','zarza',['muerde','raices','escupe','cava','sale','rugir']],['ahorcados','encina',['zarpa','abrazo','frutos','raices','latido','cuelgan','rugir']]]){S.voto='dolida';G.enter(r,9,15,1);G.fadeV=G.fadeD=0;G.slow=0;In.clear();const w={};let dano=0;run(11000,()=>{const B=G.boss;In.h.right=!B.awake;P().hp=P().mhp;P().inv=Math.min(P().inv,30);w[B.st]=1;if(P().st==='hurt')dano=1;if(G.t%200===0)P().x=60+Math.random()*(G.room.w*16-120);if(B.hp>B.mhp*.25&&G.t%60===0)B.hp-=B.mhp*.011});o['ataques de '+k]=[l.every(q=>w[q])&&dano,Object.keys(w).join()]}
 sala('dolida');{G.enter('solar',12,15,1);G.fadeV=G.fadeD=0;const B=G.boss;run(140);B.x=P().x+50;B.face=-1;B.set('guardia');const h=B.hp;P().strike([P().x,P().y-50,60,50],20,0);o['la guardia de Álvaro castiga']=[B.hp===h&&B.st==='aspa',B.st]}
 // el Acreedor usa todos sus ataques y se deja golpear
 G.enter('capilla',12,15,1);G.fadeV=G.fadeD=0;const v2={};G.slow=0;run(9000,()=>{const B=G.boss;In.h.right=!B.awake;P().hp=P().mhp;v2[B.st]=1;if(B.hp>B.mhp*.45&&G.t%60===0)B.hp-=B.mhp*.011});o.acreedor=[['aliento','rayos','calaveras','cae','cobro','rugir'].every(k=>v2[k]),Object.keys(v2).join()];
 return o});let n=0;for(const k in r){n++;if(!r[k][0])mal++;if(!r[k][0]||process.argv[2])console.log(r[k][0]?'BIEN':'MAL ',k,r[k][1]||'')}
await b.close();srv.close();console.log(mal?mal+' fallos de '+n:'Todo bien: '+n+' comprobaciones');process.exit(mal?1:0)})
