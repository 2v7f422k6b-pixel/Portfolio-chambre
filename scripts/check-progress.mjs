import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync,existsSync} from 'node:fs';

const source=readFileSync(new URL('../nana-progress.js',import.meta.url),'utf8');
const key='nana-visitor-progress-v1',roomKey='nana-room-exploration-20261104-v1';
test('Seeing the soot sprites unlocks the three Chihiro pieces once and persists',()=>{
 const storage=new Map(),{p}=browser({storage}),awards=[];
 const outfit=p.outfits.find(o=>o.id==='chihiro');
 assert.deepEqual(Array.from(outfit.pieces),['top-chihiro','pants-chihiro','shoes-chihiro']);
 assert.equal(p.unlockedOutfit('chihiro'),false);
 p.subscribe(({added})=>awards.push(...added));
 p.feat('noiraudes-seen');p.feat('noiraudes-seen');
 assert.equal(awards.filter(id=>id==='outfit:chihiro').length,1);
 assert.equal(browser({storage}).p.unlockedOutfit('chihiro'),true);
});
test('Kokeshi unlocks the yukata only after activation and remembers it',()=>{
 const storage=new Map(),{p}=browser({storage});
 assert.equal(p.unlockedOutfit('yukata'),false);
 p.visit('objet/kokeshi');assert.equal(p.unlockedOutfit('yukata'),false);
 p.feat('kokeshi-yukata');assert.equal(p.unlockedOutfit('yukata'),true);
 assert.equal(browser({storage}).p.unlockedOutfit('yukata'),true);
 assert.deepEqual(Array.from(p.outfits.find(o=>o.id==='yukata').pieces),['jacket-yukata']);
});
test('Kikujiro discovery persists before the future outfit exists',()=>{
 const storage=new Map(),{p}=browser({storage});p.visit('objet/clochette-kikujiro');p.feat('kikujiro-chime');
 const restored=browser({storage}).p;assert(restored.hasFeat('kikujiro-chime'));assert(restored.hasVisit('objet/clochette-kikujiro'));
 assert(!restored.outfits.some(o=>o.id==='kikujiro'),'No empty outfit is advertised before the artist supplies the pieces');
});
test('BLAST unlocks Hachi, persists for future Nana pieces and preserves the legacy toast reward',()=>{
 const storage=new Map(),{p}=browser({storage});
 assert.equal(p.unlockedOutfit('hachi'),false);p.feat('nana-blast');assert.equal(p.unlockedOutfit('hachi'),true);
 const restored=browser({storage}).p;assert.equal(restored.unlockedOutfit('hachi'),true);assert.equal(restored.hasFeat('nana-blast'),true);
 const legacy=browser().p;legacy.feat('nana-toast');assert.equal(legacy.unlockedOutfit('hachi'),true);
 const outfit=restored.outfits.find(o=>o.id==='hachi');assert(!outfit.rule.fr.includes('fraises'));assert.equal(outfit.pieces.length,9);
});
test('Helly five-piece collection unlocks through Macrodata Refinement and supports creator preview',()=>{
 const storage=new Map(),{p}=browser({storage}),outfit=p.outfits.find(o=>o.id==='severance');
 assert.equal(outfit.pieces.length,5);assert.equal(Object.values(outfit.values).length,5);
 assert.equal(p.unlockedOutfit('severance'),false);p.feat('mononoke-kodama');assert.equal(p.unlockedOutfit('severance'),false);
 p.feat('severance-refined');assert.equal(p.unlockedOutfit('severance'),true);
 assert.equal(browser({storage}).p.unlockedOutfit('severance'),true);
 assert.equal(browser({creator:true}).p.unlockedOutfit('severance',true),true);
});
test('Mononoke twelve-piece collection is gated by the last Kodama and supports creator previews',()=>{
 const storage=new Map(),{p}=browser({storage}),outfit=p.outfits.find(o=>o.id==='mononoke');
 assert.equal(outfit.pieces.length,12);assert.equal(Object.values(outfit.values).length+outfit.makeup.length,12);
 assert.equal(p.unlockedOutfit('mononoke'),false);p.feat('kero-awake');assert.equal(p.unlockedOutfit('mononoke'),false);
 p.feat('mononoke-kodama');assert.equal(p.unlockedOutfit('mononoke'),true);
 assert.equal(browser({storage}).p.unlockedOutfit('mononoke'),true);
 assert.equal(browser({creator:true}).p.unlockedOutfit('mononoke',true),true);
});
test('Sakura main outfit and pyjamas are distinct collections unlocked by Kero',()=>{
 const storage=new Map(),{p}=browser({storage}),main=p.outfits.find(o=>o.id==='sakura-main'),pyjama=p.outfits.find(o=>o.id==='sakura-pyjama');
 assert.equal(main.pieces.length,8);assert.equal(Object.values(main.values).length,8);
 assert.equal(pyjama.pieces.length,2);assert(!main.pieces.some(id=>pyjama.pieces.includes(id)));
 assert.equal(p.unlockedOutfit('sakura-main'),false);assert.equal(p.unlockedOutfit('sakura-pyjama'),false);
 p.feat('kero-awake');assert.equal(p.unlockedOutfit('sakura-main'),true);assert.equal(p.unlockedOutfit('sakura-pyjama'),true);
 assert.equal(browser({storage}).p.unlockedOutfit('sakura-main'),true);
 assert.equal(browser({creator:true}).p.unlockedOutfit('sakura-main',true),true);
});
test('Olive Hoover five-piece collection unlocks only with its yellow miniature van',()=>{
 const storage=new Map(),{p}=browser({storage}),outfit=p.outfits.find(o=>o.id==='little-miss-sunshine');
 assert.equal(outfit.pieces.length,5);assert.equal(Object.values(outfit.values).length,5);
 assert.equal(p.unlockedOutfit('little-miss-sunshine'),false);
 p.feat('gokinjo-happy-berry');p.feat('kero-awake');assert.equal(p.unlockedOutfit('little-miss-sunshine'),false);
 p.feat('olive-van-started');assert.equal(p.unlockedOutfit('little-miss-sunshine'),true);
 assert.equal(browser({storage}).p.unlockedOutfit('little-miss-sunshine'),true);
 assert.equal(browser({creator:true}).p.unlockedOutfit('little-miss-sunshine',true),true);
});
test('Gokinjo six-piece collection is gated by its Happy Berry cushion',()=>{
 const storage=new Map(),{p}=browser({storage}),outfit=p.outfits.find(o=>o.id==='gokinjo');
 assert.equal(outfit.pieces.length,6);assert.equal(Object.values(outfit.values).length,6);
 assert.equal(p.unlockedOutfit('gokinjo'),false);
 p.feat('kero-awake');p.feat('paprika-butterfly');assert.equal(p.unlockedOutfit('gokinjo'),false);
 p.feat('gokinjo-happy-berry');assert.equal(p.unlockedOutfit('gokinjo'),true);
 assert.equal(browser({storage}).p.unlockedOutfit('gokinjo'),true);
 assert.equal(browser({creator:true}).p.unlockedOutfit('gokinjo',true),true);
});
test('Sakura pyjamas are a distinct two-piece collection gated by Kero',()=>{
 const storage=new Map(),{p}=browser({storage}),outfit=p.outfits.find(o=>o.id==='sakura-pyjama');
 assert.equal(outfit.pieces.length,2);assert.equal(Object.values(outfit.values).length,2);
 assert.equal(outfit.values.tops,'top-sakura-pyjama');assert.equal(outfit.values.pants,'pants-sakura-pyjama');
 assert.equal(p.unlockedOutfit('sakura-pyjama'),false);
 p.feat('paprika-butterfly');p.feat('nana-toast');assert.equal(p.unlockedOutfit('sakura-pyjama'),false);
 p.feat('kero-awake');assert.equal(p.unlockedOutfit('sakura-pyjama'),true);
 assert.equal(browser({storage}).p.unlockedOutfit('sakura-pyjama'),true);
 assert.equal(browser({creator:true}).p.unlockedOutfit('sakura-pyjama',true),true);
});
test('Paprika four-piece collection requires the butterfly, independently of Hachi',()=>{
 const storage=new Map(),{p}=browser({storage}),outfit=p.outfits.find(o=>o.id==='paprika');
 assert.equal(outfit.pieces.length,4);assert.equal(Object.values(outfit.values).length,4);
 assert.equal(p.unlockedOutfit('paprika'),false);
 p.visit('jeu/dressing');p.feat('nana-toast');assert.equal(p.unlockedOutfit('paprika'),false);
 p.feat('paprika-butterfly');assert.equal(p.unlockedOutfit('paprika'),true);
 assert.equal(browser({storage}).p.unlockedOutfit('paprika'),true);
 assert.equal(browser({creator:true}).p.unlockedOutfit('paprika',true),true);
 assert.equal(browser({creator:true}).p.unlockedOutfit('paprika'),false);
});
test('Hachi collection has nine pieces, locks until the strawberry toast and persists together',()=>{
 const storage=new Map(),{p}=browser({storage}),hachi=p.outfits.find(o=>o.id==='hachi');
 assert.equal(hachi.pieces.length,9);assert.equal(Object.values(hachi.values).length,9);
 assert.equal(p.unlockedOutfit('hachi'),false);
 p.visit('jeu/dressing');p.visit('objet/lampe-fleur');
 assert.equal(p.unlockedOutfit('hachi'),false);
 p.feat('nana-toast');assert.equal(p.unlockedOutfit('hachi'),true);
 assert.equal(browser({storage}).p.unlockedOutfit('hachi'),true);
 assert.equal(browser({creator:true}).p.unlockedOutfit('hachi',true),true);
 assert.equal(browser({creator:true}).p.unlockedOutfit('hachi'),false);
});
test('new smiley and Tamagotchi rewards require their real interactions and persist',()=>{
  for(const action of ['feed','sleep','draw','music','cuddle']){
    const storage=new Map(),{p}=browser({storage});
    assert.equal(p.unlockedOutfit('smiley'),false);
    assert.equal(p.unlockedOutfit('tamagotchi'),false);
    p.visit('jeu/tamagotchi');
    assert.equal(p.unlockedOutfit('tamagotchi'),false);
    p.feat('care-'+action);
    assert.equal(p.unlockedOutfit('tamagotchi'),true);
    assert.equal(p.unlockedOutfit('smiley'),false);
    p.visit('objet/lampe-fleur');
    assert.equal(p.unlockedOutfit('smiley'),true);
    const saved=browser({storage}).p;
    assert.equal(saved.unlockedOutfit('smiley'),true);
    assert.equal(saved.unlockedOutfit('tamagotchi'),true);
  }
});
function browser({storage=new Map(),blocked=false,creator=false,search=''}={}){
  const handlers=new Map();
  const env={URLSearchParams,location:{search},document:{addEventListener(){},querySelector(){return null;}},
    localStorage:{getItem:k=>{if(blocked)throw Error('blocked');return storage.get(k)||null;},setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v);}},
    sessionStorage:{getItem:()=>creator?'1':null},addEventListener:(name,fn)=>handlers.set(name,fn)};
  env.window=env;env.parent=env;
  vm.runInNewContext(source,env);
  return {p:env.NanaProgress,env,storage,emit:(name,event)=>handlers.get(name)?.(event)};
}
test('old discoveries and the existing clown key survive migration without awarding anything twice',()=>{
  const storage=new Map([[roomKey,JSON.stringify({discovered:['object:latte','object:book','mirror'],celebrated:false})],['nana-clown-outfit-unlocked-v1','1']]);
  const {p}=browser({storage});const changes=[];p.subscribe(x=>changes.push(x));
  assert.equal(p.hasVisit('jeu/latte'),true);assert.equal(p.unlockedOutfit('clown'),true);
  assert.equal(p.unlockedOutfit('cafe'),false); // visiting a mug does not finish a recipe
  const cafe=p.outfits.find(x=>x.id==='cafe');
  assert.equal(cafe.values.tops,'top-bear');assert.ok(cafe.pieces.includes('top-bear'));
  p.refresh();assert.equal(changes[0].added.length,0);
  p.feat('latte-made');assert.equal(p.unlockedOutfit('cafe'),true);
  const notices=changes.length;p.feat('latte-made');assert.equal(changes.length,notices);
  const reloaded=browser({storage}).p;assert.equal(reloaded.unlockedOutfit('cafe'),true);
  assert.deepEqual(JSON.parse(storage.get(roomKey)).discovered,['object:latte','object:book','mirror']);
});
test('corrupted or unavailable storage leaves a working in-memory visit',()=>{
  for(const options of [{blocked:true},{storage:new Map([[key,'{"visits":42,"feats":null}'],[roomKey,'null']])},{storage:new Map([[key,'broken json']])}]){
    const {p}=browser(options);p.visit('jeu/coloring');p.feat('beads-made');
    assert.equal(p.unlockedOutfit('atelier'),true);assert.equal(p.unlockedOutfit('tresors'),true);
  }
});
test('a deep link and its exact room object share one discovery',()=>{
  const {p,env}=browser();const discovered=new Set();
  env.NanaDiscoveries={remember:id=>discovered.add(id),raw:()=>[...discovered]};
  p.visit('jeu/dressing/tenue/clown');p.visit('jeu/dressing');p.visit('livre/la-princesse-clown/page/4');
  assert.deepEqual([...discovered],['mirror','object:book']);assert.equal(p.fullRoom(),false);
  assert.deepEqual(Array.from(p.snapshot().room.discovered),['livre/la-princesse-clown']);
  assert.equal(p.snapshot().visits.length,2);
});
test('unknown events and unknown routes cannot unlock a gift or an outfit',()=>{
  const {p}=browser();p.feat('reward:merci10');p.feat('anything');p.visit('jeu/unknown');p.visit('shop');
  assert.equal(p.snapshot().feats.length,0);assert.equal(p.snapshot().visits.length,0);assert.equal(p.fullRoom(),false);
  p.selectTitle('resident');assert.equal(p.snapshot().title,null);
});
test('creator previews unlock clothing for testing without earning stickers, titles or discounts',()=>{
  const {p}=browser({creator:true});p.feat('latte-made');p.visit('jeu/coloring');
  assert.equal(p.unlockedOutfit('cafe',true),true);assert.equal(p.unlockedOutfit('cafe'),false);
  assert.equal(p.snapshot().feats.length,0);assert.equal(p.snapshot().visits.length,0);assert.equal(p.fullRoom(),false);
  const preview=browser({search:'?previewReward=1'}).p;preview.feat('latte-made');assert.equal(preview.unlockedOutfit('cafe'),false);
});
test('different self-care actions are counted once, titles can be worn and removed',()=>{
  const {p}=browser();p.feat('care-feed');p.feat('care-feed');p.feat('care-sleep');
  assert.equal(p.titles.find(x=>x.id==='care').earned(),false);
  p.feat('care-cuddle');assert.equal(p.titles.find(x=>x.id==='care').earned(),true);
  p.selectTitle('care');assert.equal(p.snapshot().title,'care');p.selectTitle(null);assert.equal(p.snapshot().title,null);
});
test('simultaneous tabs merge discoveries rather than overwriting them',()=>{
  const storage=new Map(),a=browser({storage}),b=browser({storage});
  a.p.visit('jeu/latte');b.p.visit('jeu/coloring');a.p.feat('latte-made');b.p.feat('beads-made');
  a.emit('storage',{key});
  for(const p of [a.p,b.p,browser({storage}).p]){
    assert.equal(p.hasVisit('jeu/latte'),true);assert.equal(p.hasVisit('jeu/coloring'),true);
    assert.equal(p.unlockedOutfit('cafe'),true);assert.equal(p.unlockedOutfit('tresors'),true);
  }
});
test('every collectible uses an existing drawing and every bonus outfit uses actual clothing',()=>{
  const {p}=browser();
  for(const entry of [...p.games,...p.stickers,...p.secrets,...p.outfits]){
    const path=typeof entry.image==='object'?entry.image.src:entry.image;
    assert.ok(existsSync(new URL('../'+path,import.meta.url)),path);
  }
  const dressing=readFileSync(new URL('../about-me.html',import.meta.url),'utf8');
  const assets=JSON.parse(dressing.match(/<script type="application\/json" id="assets">([^]*?)<\/script>/)[1]);
  for(const outfit of p.outfits)for(const id of [...Object.values(outfit.values),...(outfit.makeup||[])])assert.ok(assets.items[id],id);
});
test('the three personal secrets replace the old interactions without losing saved history',()=>{
  const storage=new Map([[key,JSON.stringify({visits:[],feats:['secret-rug','secret-cookie','secret-typewriter','secret-twist'],title:null})]]);
  const {p}=browser({storage});
  assert.deepEqual(Array.from(p.secrets,x=>x.id),['secret-memory-box','secret-typewriter','secret-childhood-drawing']);
  assert.equal(p.secrets.filter(x=>p.hasFeat(x.id)).length,1);
  assert.equal(p.hasFeat('secret-cookie'),true);
  assert.equal(p.titles.find(x=>x.id==='detective').earned(),false);
  p.feat('secret-childhood-drawing');assert.equal(p.hasFeat('secret-childhood-drawing'),false);
  p.feat('secret-memory-box');p.feat('secret-memory-box');
  assert.equal(p.secrets.filter(x=>p.hasFeat(x.id)).length,2);
  assert.equal(p.titles.find(x=>x.id==='detective').earned(),true);
  assert.equal(browser({storage}).p.hasFeat('secret-memory-box'),true);
});
test('opening a route or the cookie never awards the hidden memory box',()=>{
  const {p}=browser();p.visit('secret/boite-a-souvenirs');p.visit('jeu/fortune-cookie');
  assert.equal(p.hasFeat('secret-memory-box'),false);assert.equal(p.hasFeat('secret-cookie'),false);
  assert.equal(p.hasVisit('jeu/fortune-cookie'),true);
});


test('Miffy and DJ unlock only through their activity, persist and notify once',()=>{
 const {p,storage}=browser();const notices=[];p.subscribe(e=>notices.push(...e.added));
 p.visit('jeu/mimilab');assert.equal(p.unlockedOutfit('dj'),false);
 p.visit('objet/miffy');assert.equal(p.unlockedOutfit('miffy'),false);
 for(let i=0;i<6;i++)p.readDialogueLine('miffy',i);
 assert.equal(p.unlockedOutfit('miffy'),true);
 assert.equal(p.unlockedOutfit('dj'),false);
 p.feat('minilab-composed');p.feat('minilab-composed');
 assert.equal(p.unlockedOutfit('dj'),true);
 assert.equal(notices.filter(x=>x==='outfit:dj').length,1);
 const reloaded=browser({storage}).p;assert.equal(reloaded.unlockedOutfit('dj'),true);assert.equal(reloaded.unlockedOutfit('miffy'),true);
 for(const opts of [{creator:true},{search:'?previewReward=1'}]){
  const q=browser(opts).p;q.feat('minilab-composed');q.visit('objet/miffy');
  for(let i=0;i<6;i++)q.readDialogueLine('miffy',i);
  assert.equal(q.unlockedOutfit('dj'),false);assert.equal(q.unlockedOutfit('miffy'),false);
  assert.equal(q.dialogueProgress('miffy').read.length,0);
 }
});
test('Miffy requires six unique lines, not a visit, repeats or Sonny dialogue',()=>{
 const storage=new Map([[key,JSON.stringify({visits:['objet/miffy'],feats:[]})],
  [roomKey,JSON.stringify({discovered:['object:miffy']})]]);
 let {p}=browser({storage});
 assert.equal(p.unlockedOutfit('miffy'),false);
 for(let i=0;i<6;i++){p.readDialogueLine('miffy',0);p.readDialogueLine('sonny-angel',i);}
 for(const i of [-1,6,NaN,'1',1.2])p.readDialogueLine('miffy',i);
 p.readDialogueLine('other',0);
 assert.equal(p.hasReadDialogue('sonny-angel'),true);
 assert.equal(p.unlockedOutfit('miffy'),false);
 assert.equal(p.dialogueProgress('miffy').read.length,1);
 for(let i=1;i<5;i++)p.readDialogueLine('miffy',i);
 p=browser({storage}).p;
 assert.equal(p.dialogueProgress('miffy').read.length,5);
 assert.equal(p.unlockedOutfit('miffy'),false);
 const notices=[];p.subscribe(e=>notices.push(...e.added));
 p.readDialogueLine('miffy',5);p.readDialogueLine('miffy',5);
 assert.equal(p.unlockedOutfit('miffy'),true);
 assert.equal(notices.filter(x=>x==='outfit:miffy').length,1);
 assert.equal(browser({storage}).p.unlockedOutfit('miffy'),true);
});
test('dialogue merges between tabs and remains usable with unavailable storage',()=>{
 const storage=new Map(),a=browser({storage}),b=browser({storage});
 for(let i=0;i<6;i++)(i%2?a:b).p.readDialogueLine('miffy',i);
 for(const tab of [a,b]){
  tab.emit('storage',{key:tab.p.DIALOGUE_KEY});
  assert.equal(tab.p.unlockedOutfit('miffy'),true);
 }
 const {p}=browser({blocked:true});
 for(let i=0;i<6;i++)p.readDialogueLine('miffy',i);
 assert.equal(p.unlockedOutfit('miffy'),true);
});
test('silent recordings do not qualify, music on either channel does',()=>{
 const recorder=readFileSync(new URL('../dreamlab-multitrack.js',import.meta.url),'utf8');
 const fn=recorder.slice(recorder.indexOf('function containsMusic('),recorder.indexOf('  const en='));
 const containsMusic=vm.runInNewContext('('+fn.trim()+')');
 const audio=channels=>({numberOfChannels:channels.length,getChannelData:i=>Float32Array.from(channels[i])});
 assert.equal(containsMusic(audio([[0,0,0],[0,0,0]])),false);
 assert.equal(containsMusic(audio([[0,.00001,0]])),false);
 assert.equal(containsMusic(audio([[0,0,0],[0,-.05,0]])),true);
});

test('Sonny hood and headlamp require their own discoveries and survive reload',()=>{
 const {p,storage}=browser();
 assert.equal(p.unlockedOutfit('sonny'),false);assert.equal(p.unlockedOutfit('night-explorer'),false);
 for(let i=0;i<6;i++)p.readDialogueLine('miffy',i);
 assert.equal(p.unlockedOutfit('sonny'),false);
 for(let i=0;i<5;i++)p.readDialogueLine('sonny-angel',i);
 assert.equal(p.unlockedOutfit('sonny'),false);
 p.readDialogueLine('sonny-angel',5);
 assert.equal(p.unlockedOutfit('sonny'),true);
 assert.equal(p.unlockedOutfit('night-explorer'),false);
 p.visit('night');assert.equal(p.unlockedOutfit('night-explorer'),true);
 const reloaded=browser({storage}).p;
 assert.equal(reloaded.unlockedOutfit('sonny'),true);assert.equal(reloaded.unlockedOutfit('night-explorer'),true);
});
test('Sonny and supplied hat hair use the tattooed bald body while the bear sweater keeps hair',()=>{
 const html=readFileSync(new URL('../about-me.html',import.meta.url),'utf8');
 const assets=JSON.parse(html.split('id="assets">')[1].split('</script>')[0]);
 assert.ok(existsSync(new URL('../'+assets.hairlessBase,import.meta.url)));
 const fn=html.slice(html.indexOf('function outfitLayers(){'),html.indexOf('let avatarRevision='));
 const slots={hat:'head-sonny-rabbit',jackets:'jacket-purple',makeup:new Set()};
 const env={slots,data:assets,BASE:assets.base,HAIRLESS_BASE:assets.hairlessBase,ITEMS:assets.items,FITTED:assets.fitted,SPRITES:assets.sprites,
  PULLOVERS:new Set(),badgeCarrier:()=>null,badgeFrame:()=>null,raisedCollar:()=>null,bagFits:()=>({}),underJacketClip:()=>null,GREEN_COAT_BOTTOM_FITS:{},FACE_FOREGROUND:[]};
 vm.runInNewContext(html.slice(html.indexOf('const correctionFile='),html.indexOf('const collarCache')),env);
 const layers=vm.runInNewContext('('+fn.trim()+')',env);
 for(const jacket of ['jacket-purple',null]){
  slots.jackets=jacket;
  const bodies=layers().filter(x=>x.z===1||x.z===13);
  assert.equal(bodies.length,jacket?2:1);
  assert.ok(bodies.every(x=>x.src==='assets/dressing-lena/corrections/ajustement-dressing-35.png'));
  assert.equal(bodies[0].clip,undefined);
 }
 for(const hat of ['head-bucket-blue','head-bucket-beige','head-george-sand']){slots.hat=hat;assert.ok(layers().filter(x=>x.z===1||x.z===13).every(x=>x.src.endsWith('ajustement-dressing-35.png')));}
 slots.hat=null;slots.sweater='top-bear';slots.jackets='jacket-purple';
 assert.ok(layers().filter(x=>x.z===1||x.z===13).every(x=>x.src===assets.base));
 assert.ok(layers().some(x=>x.id==='top-bear'&&x.hood&&x.z>13));
 slots.sweater=null;
 for(const hat of [null,'head-headlamp','head-miffy']){
  slots.hat=hat;slots.jackets='jacket-purple';
  assert.ok(layers().filter(x=>x.z===1||x.z===13).every(x=>x.src===assets.base));
 }
 slots.hat='head-pink-hood';slots.jackets=null;
 assert.equal(layers().find(x=>x.body).src,'assets/dressing-lena/corrections/ajustement-dressing-35.png');
 slots.handObject='held-vivienne';
 assert.equal(layers().find(x=>x.body).src,'assets/dressing-lena/calque-dressing-6652.png');
 assert.equal(layers().filter(x=>/^held-/.test(x.role||'')).length,3);
 slots.hat=null;
 assert.equal(layers().find(x=>x.body).src,'assets/dressing-lena/calque-dressing-6650.png');
 slots.handObject=null;slots.glasses='head-pink-glasses';slots.bracelets='jewelry-dj-bracelets';
 for(const hat of ['head-pink-hood','head-band-pink','head-band-blue','head-clown-wig','head-cap']){
  slots.hat=hat;const entries=layers();
  assert(entries.find(e=>e.id===slots.glasses).z<entries.find(e=>e.id===hat).z);
  assert(entries.find(e=>e.id===slots.bracelets).z>19.5);
 }
});

test('paint overalls unlock with the existing atelier activity and retain that saved discovery',()=>{
 const {p,storage}=browser();const notices=[];p.subscribe(e=>notices.push(...e.added));
 assert.equal(p.unlockedOutfit('atelier'),false);
 const atelier=p.outfits.find(x=>x.id==='atelier');
 assert.ok(atelier.pieces.includes('suit-paint'));assert.equal(atelier.values.overalls,'suit-paint');
 p.visit('jeu/coloring');p.visit('jeu/coloring');
 assert.equal(p.unlockedOutfit('atelier'),true);
 assert.equal(notices.filter(x=>x==='outfit:atelier').length,1);
 assert.equal(browser({storage}).p.unlockedOutfit('atelier'),true);
});
test('overalls combine with tops and jackets and exclude other bottoms in either selection order',()=>{
 const html=readFileSync(new URL('../about-me.html',import.meta.url),'utf8');
 const assets=JSON.parse(html.split('id="assets">')[1].split('</script>')[0]);
 const slots={tops:'top-white',jackets:'jacket-purple',pants:'pants-pajama',skirts:null,dresses:null,overalls:null,makeup:new Set()};
 const env={slots,ITEMS:assets.items,PULLOVERS:new Set(['top-pullover','top-lime']),progress:null,clownActive:false,render:()=>{},itemUnlocked:()=>true};
 const slotFn=html.slice(html.indexOf('function slotFor(id){'),html.indexOf('function selected(id)'));
 const selectFn=html.slice(html.indexOf('function select(id){'),html.indexOf('function applyPreset(i)'));
 env.window={};vm.runInNewContext(readFileSync(new URL('../dressing-rules.js',import.meta.url),'utf8'),env);env.rules=env.window.NanaWardrobeRules;vm.runInNewContext(slotFn+selectFn,env);
 env.select('suit-paint');assert.equal(slots.overalls,'suit-paint');assert.equal(slots.pants,null);
 assert.equal(slots.tops,'top-white');assert.equal(slots.jackets,'jacket-purple');
 env.select('top-gabzilla');assert.equal(slots.overalls,'suit-paint');assert.equal(slots.tops,'top-gabzilla');
 for(const id of ['pants-pajama','skirt-black','dress-blue','suit-miffy']){
  env.select(id);assert.equal(slots.overalls,null);
  env.select('suit-paint');assert.equal(slots.overalls,'suit-paint');
  for(const key of ['pants','skirts','dresses'])assert.equal(slots[key],null);
 }
 env.select('suit-paint');assert.equal(slots.overalls,null);
});

test('Shining requires the typewriter and cafe socks follow the latte reward',()=>{
 const {p,storage}=browser();
 const cafe=p.outfits.find(x=>x.id==='cafe');assert.ok(cafe.pieces.includes('hosiery-cafe'));assert.equal(cafe.values.hosiery,'hosiery-cafe');
 assert.equal(p.unlockedOutfit('shining'),false);p.feat('latte-made');assert.equal(p.unlockedOutfit('shining'),false);
 p.feat('secret-typewriter');assert.equal(p.unlockedOutfit('shining'),true);assert.equal(browser({storage}).p.unlockedOutfit('shining'),true);
 assert.equal(p.outfits.find(x=>x.id==='shining').pieces.length,4);
});

test('camera needs distinct photos across visits; phone and waistcoat have separate triggers',()=>{
 const {p,storage}=browser();const ids=['a','b','c','d','e','f','g'];
 p.readPolaroid('a',ids);p.readPolaroid('a',ids);p.readPolaroid('unknown',ids);
 assert.equal(p.unlockedOutfit('photographer'),false);
 for(const id of ids.slice(1,6))p.readPolaroid(id,ids);
 const q=browser({storage}).p;assert.equal(q.unlockedOutfit('photographer'),false);q.readPolaroid('g',ids);assert.equal(q.unlockedOutfit('photographer'),true);
 assert.equal(q.unlockedOutfit('flower'),false);assert.equal(q.unlockedOutfit('tresors'),false);
 q.visit('objet/lampe-fleur');assert.equal(q.unlockedOutfit('flower'),false);assert.equal(q.unlockedOutfit('tresors'),false);
 q.feat('beads-made');assert.equal(q.unlockedOutfit('tresors'),true);
 const creator=browser({creator:true}).p;for(const id of ids)creator.readPolaroid(id,ids);assert.equal(creator.unlockedOutfit('photographer'),false);
});

function explore(p,d){
  if(d.id==='landscapes')for(const place of ['paris','pink','marseille','japon'])p.feat('landscape-'+place);
  else if(d.id==='gashapon')for(let i=7545;i<=7559;i++)p.feat('charm-gacha-'+i);
  else if(d.id==='mononoke-kodama')for(let i=1;i<=5;i++)p.feat('kodama-'+i);
  else for(const action of d.evidence){
    if(action.startsWith('object:'))p.visit('objet/'+action.slice(7));
    else if(action.includes('/') || action==='night' || action==='photos')p.visit(action);
    else p.feat(action);
  }
}
function roomBrowser(options){
  const tab=browser(options),raw=new Set();
  tab.env.NANA_ROOM_ZONES=[{id:'chat'},{id:'vase'},{id:'miffy'}];
  tab.env.NanaDiscoveries={remember:id=>raw.add(id),raw:()=>[...raw]};
  return tab;
}
test('46 distinct experiences award five milestones and six collection badges exactly once',()=>{
 const {p,storage}=roomBrowser(),notices=[];
 p.subscribe(e=>notices.push(...e.added));
 assert.equal(p.discoveries.length,46);
 for(const [i,d] of p.discoveries.entries()){
   explore(p,d);explore(p,d);
   assert.equal(p.snapshot().room.discovered.length,i+1,d.name.fr);
   for(const badge of p.stickers.filter(b=>b.percent!==undefined))
     assert.equal(badge.earned(),(i+1)*100>=46*badge.percent);
 }
 assert(p.fullRoom());
 assert.equal(p.stickers.filter(b=>b.earned()).length,11);
 assert.equal(notices.filter(x=>x.startsWith('sticker:')).length,11);
 assert.equal(browser({storage}).p.stickers.filter(b=>b.earned()).length,11);
});
test('partial collections keep their progress across visits and award one badge when complete',()=>{
 const {p,storage}=browser();
 for(let i=7545;i<7559;i++)p.feat('charm-gacha-'+i);
 for(const place of ['japon','japon','pink','paris'])p.feat('landscape-'+place);
 const restored=browser({storage}).p;
 assert.deepEqual(Array.from(restored.snapshot().room.counters.gashapon),[14,15]);
 assert.deepEqual(Array.from(restored.snapshot().room.counters.landscapes),[3,4]);
 for(const id of ['gashapon','landscapes'])assert(!restored.stickers.find(x=>x.id===id).earned());
 restored.feat('charm-gacha-7559');restored.feat('landscape-marseille');
 for(const id of ['gashapon','landscapes'])assert(restored.stickers.find(x=>x.id===id).earned());
});

test('saved room totals restore thresholds and patch progress merges between tabs',()=>{
 const required=Array.from({length:48},(_,i)=>'object:'+i);
 const storage=new Map([[roomKey,JSON.stringify({required,discovered:required.slice(0,24)})]]);
 const a=browser({storage}),b=browser({storage});
 assert.equal(a.p.stickers.filter(x=>x.earned()).length,3);
 storage.set(roomKey,JSON.stringify({required,discovered:required}));a.emit('storage',{key:roomKey});
 b.emit('storage',{key:b.p.BADGES_KEY});assert.equal(b.p.stickers.filter(x=>x.earned()).length,5);
 const old=browser({storage:new Map([[roomKey,JSON.stringify({discovered:['object:old'],celebrated:true,rewardSeen:true})]])});
 assert.equal(old.p.stickers.filter(x=>x.earned()).length,5,'previous completed explorers retain all five milestones');
 for(const options of [{creator:true},{search:'?previewReward=1'}]){
  const preview=browser(options);preview.env.NanaDiscoveries={snapshot:()=>({required,discovered:required})};preview.p.refresh();
  assert.equal(preview.p.stickers.filter(x=>x.earned()).length,0,'preview does not award patches');
  assert.equal(preview.storage.has(preview.p.BADGES_KEY),false);
 }
});

test('a legacy photo counts once; retired flower and rug targets never block completion',()=>{
 const oldRoom={discovered:['object:instax','flowers','object:tapis'],required:['object:instax','flowers'],celebrated:false};
 const storage=new Map([[roomKey,JSON.stringify(oldRoom)]]);
 const {p}=browser({storage});
 assert.equal(p.fullRoom(),false);
 assert.equal(p.snapshot().room.required.length,46);
 assert.deepEqual(Array.from(p.snapshot().room.discovered),['photos']);
 p.visit('photos');p.visit('illustrations');
 assert.deepEqual(Array.from(p.snapshot().room.discovered),['photos']);
 assert.deepEqual(JSON.parse(storage.get(roomKey)),oldRoom);
});

test('denim dress, overalls and GANNI accept a blouse in both selection orders',()=>{
 const html=readFileSync(new URL('../about-me.html',import.meta.url),'utf8');
 const assets=JSON.parse(html.split('id="assets">')[1].split('</script>')[0]);
 const env={slots:{makeup:new Set()},ITEMS:assets.items,PULLOVERS:new Set(),progress:null,clownActive:false,render:()=>{},itemUnlocked:()=>true};
 env.window={};vm.runInNewContext(readFileSync(new URL('../dressing-rules.js',import.meta.url),'utf8'),env);env.rules=env.window.NanaWardrobeRules;
 vm.runInNewContext(html.slice(html.indexOf('function slotFor(id){'),html.indexOf('function selected(id)'))+html.slice(html.indexOf('function select(id){'),html.indexOf('function applyPreset(i)')),env);
 for(const outer of ['dress-denim','suit-paint','top-ganni-knit'])for(const pair of [[outer,'top-peter-pan'],['top-peter-pan',outer]]){
  env.slots={makeup:new Set()};for(const id of pair)env.select(id);
  assert.equal(env.slots.tops,'top-peter-pan');assert.ok(Object.values(env.slots).includes(outer));
 }
 env.select('dress-blue');assert.equal(env.slots.tops,null);assert.equal(env.slots.vest,'top-ganni-knit');
});


test('George Sand follows the middle books and Inspector requires 75 percent of required discoveries',()=>{
 const {p}=roomBrowser();
 assert.equal(p.unlockedOutfit('george-sand'),false);
 p.visit('objet/souvenues');assert.equal(p.unlockedOutfit('george-sand'),true);
 for(const d of p.discoveries.slice(0,33))explore(p,d);
 assert.equal(p.snapshot().room.discovered.length,34);
 assert.equal(p.unlockedOutfit('inspector'),false);
 explore(p,p.discoveries[33]);
 assert.equal(p.unlockedOutfit('inspector'),true);
});
test('hanging plant unlocks Plantasia and treasures use the beaded bunny charm',()=>{
 const {p}=browser();p.visit('objet/lampe-fleur');
 assert.equal(p.unlockedOutfit('flower'),false);
 p.visit('objet/plante-fleur');assert.equal(p.unlockedOutfit('plantasia'),true);assert.equal(p.unlockedOutfit('flower'),false);assert.deepEqual(Array.from(p.outfits.find(x=>x.id==='plantasia').pieces),['top-plantasia']);
 assert.deepEqual(Array.from(p.outfits.find(x=>x.id==='flower').pieces),['jacket-floral','dress-floral','bag-blue-floral']);
 assert.equal(p.outfits.find(x=>x.id==='tresors').values.bagAccessories,'charm-treasures');
 p.visit('night');assert.equal(p.unlockedOutfit('night-explorer'),true);
});




 test('five distinct Kodama clicks unlock Mononoke and persist across visits',()=>{
 const storage=new Map(),a=browser({storage});
 for(let n=1;n<5;n++){a.p.feat('kodama-'+n);a.p.feat('kodama-'+n);assert.equal(a.p.unlockedOutfit('mononoke'),false);}
 const b=browser({storage});assert(b.p.hasFeat('kodama-4'));b.p.feat('kodama-5');
 assert(b.p.unlockedOutfit('mononoke'));assert(browser({storage}).p.unlockedOutfit('mononoke'));
 for(const options of [{creator:true},{search:'?previewReward=1'}]){const c=browser(options);for(let n=1;n<=5;n++)c.p.feat('kodama-'+n);assert(!c.p.hasFeat('mononoke-kodama'));}
 });
 test('Kodama discoveries merge between tabs without losing the reward',()=>{
 const storage=new Map(),a=browser({storage}),b=browser({storage});
 for(let n=1;n<=3;n++)a.p.feat('kodama-'+n);
 b.p.feat('kodama-4');b.p.feat('kodama-5');a.emit('storage',{key:a.p.KEY});
 assert(a.p.unlockedOutfit('mononoke'));assert(browser({storage}).p.unlockedOutfit('mononoke'));
 });




test('Nana and night badges use the matching room actions, with persistent horse discovery',()=>{
  const {p,storage}=browser();
  for(const id of ['nana-zola-book','nana-blast','charm-gacha-7557','charm-gacha-7558','charm-gacha-7559'])p.feat(id);
  const badge=id=>p.stickers.find(item=>item.id===id).earned();
  assert.equal(badge('the-nanas'),false);
  p.feat('niki-nana');
  assert.equal(badge('the-nanas'),true);
  p.feat('fifi-horse');
  assert.equal(browser({storage}).p.hasFeat('fifi-horse'),true);
  for(const id of ['ufo-encounter','shooting-star-encounter','night-shinkansen','night-landscape-japon','night-landscape-paris','night-landscape-pink'])p.feat(id);
  assert.equal(badge('night-owls'),false);
  p.feat('night-landscape-marseille');
  assert.equal(badge('night-owls'),true);
});
