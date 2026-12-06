import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../about-me.html',import.meta.url),'utf8');
const data=JSON.parse(html.match(/id="assets">(.*?)<\/script>/s)[1]);
const env={window:{}};vm.runInNewContext(readFileSync(new URL('../dressing-rules.js',import.meta.url),'utf8'),env);
const rules=env.window.NanaWardrobeRules;
test('Sakura scepter supports its own gloves in both orders and switches back on removal',()=>{
 const glove='accessory-sakura-gloves',scepter='held-sakura-scepter';
 for(const order of [[glove,scepter],[scepter,glove]]){
  const s={makeup:new Set()};for(const id of order)rules.choose(s,id,data.items);
  assert.equal(s.gloves,glove);assert.equal(s.handObject,scepter);
  rules.choose(s,glove,data.items);assert.equal(s.gloves,null);assert.equal(s.handObject,scepter);
  rules.choose(s,glove,data.items);rules.choose(s,scepter,data.items);
  assert.equal(s.gloves,glove);assert.equal(s.handObject,null);
 }
 for(const other of ['held-book','held-vivienne']){
  const s={gloves:glove,handObject:scepter,makeup:new Set()};rules.choose(s,other,data.items);
  assert.equal(s.handObject,other);assert.equal(s.gloves,null);
 }
 const s={gloves:glove,handObject:scepter,makeup:new Set()};rules.choose(s,'accessory-gokinjo-gloves',data.items);
 assert.equal(s.gloves,'accessory-gokinjo-gloves');assert.equal(s.handObject,null);
});
test('Olive Hoover clothes and accessories coexist in either selection order',()=>{
 const pieces=['top-olive','pants-olive-shorts','shoes-olive','jewelry-olive-wristbands','head-olive-glasses'];
 for(const order of [pieces,[...pieces].reverse()]){
  const s={makeup:new Set()};for(const id of order)rules.choose(s,id,data.items);
  assert.equal(s.tops,'top-olive');assert.equal(s.pants,'pants-olive-shorts');assert.equal(s.shoes,'shoes-olive');
  assert.equal(s.bracelets,'jewelry-olive-wristbands');assert.equal(s.glasses,'head-olive-glasses');
  rules.choose(s,'head-band-pink',data.items);assert.equal(s.glasses,'head-olive-glasses');
 }
 assert.equal(data.items['head-olive-glasses'][1],'jewelry');
});
test('Gokinjo pinafore keeps its turtleneck in either order and yellow gloves use the glove slot',()=>{
 for(const order of [['top-gokinjo','dress-gokinjo'],['dress-gokinjo','top-gokinjo']]){
  const s={makeup:new Set()};for(const id of order)rules.choose(s,id,data.items);
  for(const id of ['hosiery-gokinjo','shoes-gokinjo','accessory-gokinjo-gloves','head-gokinjo-bobbles'])rules.choose(s,id,data.items);
  assert.equal(s.tops,'top-gokinjo');assert.equal(s.dresses,'dress-gokinjo');
  assert.equal(s.gloves,'accessory-gokinjo-gloves');assert.equal(s.clips,'head-gokinjo-bobbles');
  assert.equal(s.hat,undefined,'the supplied bobbles are not a wig');
  rules.choose(s,'held-book',data.items);assert.equal(s.gloves,null);
 }
});
test('Paprika pieces remain independently selectable and share the waist accessory slot',()=>{
 const pieces=['top-paprika','pants-paprika','jewelry-paprika-belt','shoes-paprika'];
 for(const order of [pieces,[...pieces].reverse()]){
  const s={makeup:new Set()};for(const id of order)rules.choose(s,id,data.items);
  assert.equal(s.tops,'top-paprika');assert.equal(s.pants,'pants-paprika');
  assert.equal(s.belt,'jewelry-paprika-belt');assert.equal(s.shoes,'shoes-paprika');
  rules.choose(s,'jewelry-hachi-belt',data.items);assert.equal(s.belt,'jewelry-hachi-belt');
  assert.equal(s.pants,'pants-paprika');
 }
});
test('Hachi turtleneck, Seven tee, striped stockings, warmers and belt coexist in every order',()=>{
 const pieces=['top-hachi-turtleneck','top-hachi-seven','hosiery-hachi-stripes','hosiery-hachi-legwarmers','jewelry-hachi-belt'];
 for(const order of [pieces,[...pieces].reverse()]){
  const s={makeup:new Set()};for(const id of order)rules.choose(s,id,data.items);
  assert.equal(s.sheer,'top-hachi-turtleneck');assert.equal(s.tops,'top-hachi-seven');
  assert.equal(s.socks,'hosiery-hachi-stripes');assert.equal(s.legwarmers,'hosiery-hachi-legwarmers');
  assert.equal(s.belt,'jewelry-hachi-belt');
 }
});
test('pink hood hides hair and excludes clips, headphones and headlamp in either order',()=>{
 assert(rules.hairlessHeads.has('head-pink-hood'));
 for(const other of ['head-miffy-clips','head-stars','head-airpods','head-headlamp']){
  for(const order of [['head-pink-hood',other],[other,'head-pink-hood']]){
   const s={makeup:new Set()};for(const id of order)rules.choose(s,id,data.items);
   assert(!(s.hat&&(s.clips||s.headphones||s.headlamp)));
  }
 }
 const s={makeup:new Set()};for(const id of ['head-pink-hood','head-pink-glasses','held-vivienne'])rules.choose(s,id,data.items);
 assert.equal(s.hat,'head-pink-hood');assert.equal(s.glasses,'head-pink-glasses');assert.equal(s.handObject,'held-vivienne');
});
test('beige underlayer combines with sweaters and Vivienne bag replaces same-hand objects',()=>{
 const s={makeup:new Set()};for(const id of ['top-beige-turtleneck','top-pullover','held-book','held-vivienne'])rules.choose(s,id,data.items);
 assert.equal(s.tops,'top-beige-turtleneck');assert.equal(s.sweater,'top-pullover');assert.equal(s.handObject,'held-vivienne');
 assert.equal(data.sprites['held-vivienne'],'assets/dressing-lena/held-vivienne-6745.png');
 assert.equal(data.fitted['shoes-blue-heels'],'assets/dressing-lena/shoes-blue-heels-6740.png');
});
test('base tights, lace overlay and socks can coexist',()=>{
 const s={makeup:new Set()};for(const id of ['hosiery-red','hosiery-blue-lace','shoes-pink-lace'])rules.choose(s,id,data.items);
 assert.equal(s.hosiery,'hosiery-red');assert.equal(s.hosieryOverlay,'hosiery-blue-lace');assert.equal(s.socks,'shoes-pink-lace');
 rules.choose(s,'hosiery-dj',data.items);assert.equal(s.hosieryOverlay,'hosiery-dj');assert.equal(s.socks,'shoes-pink-lace');
});
test('Miffy clips exclude incompatible hats in either selection order',()=>{
 for(const hat of ['head-clown-wig','head-band-white','head-band-pink','head-band-blue','head-cap','head-george-sand'])for(const order of [[hat,'head-miffy-clips'],['head-miffy-clips',hat]]){
  const s={makeup:new Set()};for(const id of order)rules.choose(s,id,data.items);assert(!(s.clips&&s.hat));
 }
 const s={makeup:new Set()};rules.choose(s,'head-miffy',data.items);rules.choose(s,'head-miffy-clips',data.items);assert.equal(s.hat,'head-miffy');assert.equal(s.clips,'head-miffy-clips');
});
test('bag charms and flower bag use their correct wearing slots',()=>{
 assert.equal(rules.slotFor('jewelry-flower-long',data.items),'bags');
 for(const id of ['jewelry-coffee-lanyard','jewelry-piano-lanyard']){const s={bags:'bag-heart',makeup:new Set()};rules.choose(s,id,data.items);assert.equal(s.bags,'bag-heart');assert.equal(s.bagAccessories,id);}
});
test('old layered shirt migrates to Rock shirt',()=>{assert(!data.items['top-layered-pink']);assert.equal(data.aliases['top-layered-pink'],'top-rock-layered');});

