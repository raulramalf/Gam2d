// Movimientos nuevos, enemigos, menús, tienda, teclas, partida+ y romería.
// Uso: node pruebas/sistemas.js   (necesita playwright)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:960,height:540}});let mal=0;p.on('pageerror',e=>{mal++;console.log('ERR',e.stack.slice(0,500))});
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));await p.waitForTimeout(500);const ok=(n,v,x='')=>{if(!v)mal++;console.log(v?'BIEN':'MAL ',n,x)};
const r=await p.evaluate(()=>{window.QA=1;UI.close();const o={},S=newSave();S.voto='dolida';S.ab={tacon:1,vuelo:1,estocada:1,quejio:1};G.start(S);G.fadeV=G.fadeD=0;const P=()=>G.pl,run=(n,f)=>{for(let i=0;i<n;i++){f&&f(i);G.ui=false;G.step()}},sala=(id,x,y)=>{G.enter(id,x,y,1);G.fadeV=G.fadeD=0;In.clear();G.stop=0;G.ents=G.ents.filter(e=>!e.foe)},pon=(k,dx)=>{const e=new Foe(k,P().x+dx,P().y);G.ents.push(e);return e};
 sala('plaza',46,20);run(20);let e=pon('salinero',34);e.face=-1;const h0=e.hp;In.down('atk');run(1);In.up('atk');run(20);o.guardia=[e.hp>h0*.8,e.hp+'/'+h0];
 sala('plaza',46,20);run(20);e=pon('salinero',44);e.face=-1;P().inv=1e5;In.down('atk');run(75);const st=P().st;In.up('atk');run(20);o.cargado=[st==='carga'&&(e.hp<h0*.6||e.st==='stun'),st+' '+e.hp];
 sala('plaza',46,20);run(20);const x0=P().x;In.down('jump');run(14);In.up('jump');In.down('dodge');run(1);const v=P().st;run(16);In.up('dodge');o.vuelo=[v==='vuelo'&&P().x-x0>60,v+' '+(P().x-x0|0)];
 for(const k of ['galgo','salinero','tambor']){sala('plaza',46,20);e=pon(k,90);P().inv=0;P().hp=1e4;const vis={};run(900,()=>{vis[e.st]=1;P().inv=0});o['ataca '+k]=[P().hp<1e4&&vis.atk,Object.keys(vis)+' daño '+Math.round(1e4-P().hp)]}
 sala('plaza',46,20);const j=G.ents.find(e=>e.k==='jarra');G.S.jarras=0;P().x=j.x-20;P().face=1;In.down('atk');run(1);In.up('atk');run(20);o.vasija=[j.gone&&G.S.jarras===1];
 sala('boda',30,15);run(200,()=>{In.h.left=1;P().inv=9});In.clear();G.enter('boda',30,15,-1);G.fadeV=G.fadeD=0;const vis={};run(7000,()=>{const B=G.boss;In.h.left=P().x>300;P().inv=9;P().hp=100;if(B){vis[B.st]=1;if(B.hp>B.mhp*.45&&G.t%60===0)B.hp-=8}});o.novia=[['ancla','lanza','canto','hunde','sale','rugir'].every(k=>vis[k]),Object.keys(vis).join()];
 G.S.tears=999;UI.close();UI.trapera();UI.pick(1);o.tienda=[G.S.tears===679&&G.S.cirio===1];UI.close();
 G.S.camp=3;NPC.eusebio.fin();o.campanillas=[G.S.cu.includes('badajo')];UI.close();
 for(let i=0;i<14;i++)G.S.cartas.push(i);UI.cartas(()=>0);UI.pick(3);for(const m of ['pause','map','help','partidas','logros','opciones','libro','teclas'])UI[m](()=>0);for(const k in LIBRO)UI.ficha(k,()=>0);o.menus=[true];
 G.S.flags.fin='x';G.S.flags['calle:item:88']=1;G.rush=null;UI.save();UI.partida(OPT.slot,UI.load());UI.pick(1);o['partida+']=[G.S.ronda===1&&G.S.cu.includes('badajo')&&!G.S.ab.tacon&&G.S.flags['calle:item:88']===1&&G.S.room==='camino'];
 return o});for(const k in r)ok(k,...r[k]);
await p.evaluate(()=>{window.QA=0;UI.title();UI.teclas(()=>UI.title());UI.i=5;UI.pick(5)});await p.waitForTimeout(60);await p.keyboard.press('h');await p.waitForTimeout(60);ok('tecla nueva',await p.evaluate(()=>In.map.KeyH==='atk'&&!In.map.KeyJ));await p.evaluate(()=>{OPT.keys={};aplicaTeclas()});
await p.evaluate(()=>{UI.romeria();UI.pick(0)});for(let i=0;i<8;i++){await p.waitForTimeout(900);await p.evaluate(()=>{G.pl.inv=1e6;if(!G.boss.awake)G.pl.x=G.room.boss.trig?(G.room.boss.trig+(G.room.boss.izq?-1:1))*16:G.pl.x});await p.waitForTimeout(400);await p.evaluate(()=>G.boss&&G.boss.kill());await p.waitForTimeout(3400)}
ok('romería',await p.evaluate(()=>document.querySelector('#menu h1')?.textContent==='Romería cumplida'&&!!LOG.romeria&&OPT.rush>0),await p.evaluate(()=>document.querySelector('#menu h1')?.textContent+' '+G.room.id));
await b.close();console.log(mal?mal+' fallos':'Todo bien');process.exit(mal?1:0)})()
