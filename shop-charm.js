/* Display-only reuse of the bead workshop's original artwork and measured positions. */
(()=>{'use strict';const MAX=20;
const ART={"star":[{"src":"assets/beads/perle-5133.png","box":[23,39,840,836]},{"src":"assets/beads/perle-5134.png","box":[76,31,762,808]},{"src":"assets/beads/perle-5135.png","box":[52,140,813,778]},{"src":"assets/beads/perle-5136.png","box":[78,52,832,908]}],"flower":[{"src":"assets/beads/perle-5139.png","box":[109,177,759,752]},{"src":"assets/beads/perle-5140.png","box":[109,177,759,752]},{"src":"assets/beads/perle-5141.png","box":[109,177,759,752]},{"src":"assets/beads/perle-5142.png","box":[107,232,725,651]},{"src":"assets/beads/perle-5143.png","box":[107,232,725,651]},{"src":"assets/beads/perle-5144.png","box":[107,232,725,651]}],"heart":[{"src":"assets/beads/perle-5145.png","box":[109,205,621,687]},{"src":"assets/beads/perle-5146.png","box":[67,176,714,665]},{"src":"assets/beads/perle-5147.png","box":[82,138,704,675]},{"src":"assets/beads/perle-5148.png","box":[109,205,621,687]},{"src":"assets/beads/perle-5149.png","box":[67,176,714,665]},{"src":"assets/beads/perle-5150.png","box":[82,138,704,675]}],"rabbit":[{"src":"assets/beads/perle-5132.png","box":[306,67,461,901]}],"letter":[{"src":"assets/beads/perle-5211.png","box":[81,148,733,702]},{"src":"assets/beads/perle-5212.png","box":[78,134,726,703]},{"src":"assets/beads/perle-5213.png","box":[94,144,714,696]},{"src":"assets/beads/perle-5214.png","box":[99,147,715,697]}]};

const cleanWord=value=>String(value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
function bead(type,letter='',variant=0){
 const variants=ART[type];if(!variants)return '';
 const art=variants[Math.abs(variant)%variants.length],size=type==='rabbit'?70:36;
 return `<svg x="${-size/2}" y="${-size/2}" width="${size}" height="${size}" viewBox="${art.box.join(' ')}" preserveAspectRatio="xMidYMid meet" overflow="visible"><image href="${art.src}" width="1000" height="1000"/></svg>${type==='letter'?`<image class="bead-letter" href="assets/drawn-ui/lettre_${cleanWord(letter).slice(0,1)||'A'}.png" x="-11" y="-12" width="22" height="24" preserveAspectRatio="xMidYMid meet" pointer-events="none"/>`:''}`;
}
// Original 1600 × 2400 PNG layers share the same placement, without redrawing.
// Hidden centerline measured from perle-5260.png. The clasp area above y=1055
// in the source canvas is reserved, so bead slots never touch the strap.
const CHARM_ART={scale:.23,x:-10.575,y:-27.72};
const CHARM_BEAD_SCALE=.62;
const STRING_GUIDE=[[165.38,214.93],[164.56,218.28],[163.76,221.63],[162.61,224.84],[161.92,228.24],[161.23,231.64],[160.15,234.88],[159.39,238.25],[158.35,241.5],[157.54,244.85],[156.64,248.16],[155.74,251.47],[154.92,254.82],[154.1,258.17],[153.42,261.56],[152.49,264.87],[151.66,268.21],[150.88,271.57],[150.2,274.97],[149.5,278.37],[149.04,281.86],[148.39,285.28],[147.9,288.76],[147.66,292.35],[147.2,295.84],[146.98,299.43],[146.74,303.02],[146.51,306.61],[146.51,310.29],[146.51,313.98],[146.51,317.47],[146.74,321.06],[146.98,324.65],[147.31,328.2],[147.66,331.74],[148.13,335.23],[148.79,338.64],[149.04,342.22],[149.73,345.62],[150.2,349.11],[150.66,352.61],[151.11,356.1],[151.57,359.6],[152.26,363.0],[152.95,366.39],[153.64,369.79],[154.35,373.19],[155.17,376.53],[156.15,379.81],[156.96,383.16],[158.11,386.37],[159.39,389.52],[160.71,392.66],[161.92,395.84],[163.76,398.77],[165.38,401.78],[167.22,404.71],[169.03,407.64],[171.14,410.45],[173.1,413.32],[175.05,416.2],[177.17,419.01],[179.61,421.68],[181.9,424.42],[184.41,426.93],[187.28,428.89],[190.29,430.52],[193.53,431.59],[196.93,432.28],[200.33,432.97],[203.92,433.2],[207.32,433.43],[210.81,433.43],[214.12,432.51],[217.32,431.36],[220.21,429.43],[222.16,426.55],[223.31,423.34],[224.48,420.14],[226.08,417.12],[227.24,413.92],[227.7,410.42],[227.94,406.83],[227.94,403.15],[228.16,399.56],[228.16,395.87],[228.4,392.28],[228.62,388.69],[228.87,385.11],[228.86,381.61],[228.15,378.22],[227.17,374.94],[226.1,371.7],[225.18,368.4],[224.26,365.09],[223.8,361.6],[223.1,358.2],[222.64,354.7],[222.18,351.21],[221.94,347.63],[221.5,344.13],[221.04,340.63],[220.58,337.14],[219.88,333.74],[219.42,330.24],[218.96,326.75],[218.74,323.16],[218.28,319.67],[218.04,316.08],[217.65,312.61],[217.58,309.09],[217.36,305.5],[217.12,301.91],[216.66,298.41],[216.2,294.92],[215.98,291.33],[216.2,287.74],[216.2,284.25],[215.98,280.66],[215.74,277.07],[215.06,273.67],[214.6,270.17],[213.9,266.77],[213.22,263.37],[212.76,259.88],[212.52,256.29],[212.06,252.8],[211.83,249.21],[211.14,245.81],[210.21,242.51],[209.3,239.2],[208.61,235.8],[207.92,232.4],[207.43,228.92],[207.0,225.41],[206.78,221.82],[206.12,218.41],[205.62,214.93]];
const STRING_SLOTS=(()=>{
 const distances=[0];
 for(let i=1;i<STRING_GUIDE.length;i++){
  const a=STRING_GUIDE[i-1],b=STRING_GUIDE[i];
  distances.push(distances[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]));
 }
 const length=distances[distances.length-1];
 return Array.from({length:MAX},(_,slot)=>{
  const distance=length*slot/(MAX-1);
  const i=Math.max(1,distances.findIndex(d=>d>=distance));
  const a=STRING_GUIDE[i-1],b=STRING_GUIDE[i];
  const t=(distance-distances[i-1])/(distances[i]-distances[i-1]);
  return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t};
 });
})();

window.NanaShopCharm={render(saved=false,variant=0){
 let beads=Array.from({length:16},(_,i)=>({type:['heart','flower','star'][(i+variant)%3],variant:(i+variant)%4,slot:Math.round(i*19/15)}));
 if(saved){try{const data=JSON.parse(localStorage.getItem('nana-bead-charm-v1'));if(Array.isArray(data?.beads)&&data.beads.length)beads=data.beads.filter(b=>b&&['heart','flower','star','letter'].includes(b.type)&&Number.isInteger(b.slot)&&b.slot>=0&&b.slot<20).slice(0,20).map(b=>({...b,variant:Number.isInteger(b.variant)?Math.abs(b.variant):0}));}catch(_){}}
 const nodes=beads.map(b=>{const p=STRING_SLOTS[b.slot];return `<g transform="translate(${p.x} ${p.y}) scale(${CHARM_BEAD_SCALE})">${bead(b.type,b.letter,b.variant)}</g>`;}).join('');
 return `<svg class="charm-art" viewBox="105 0 160 515" aria-hidden="true"><g transform="translate(${CHARM_ART.x} ${CHARM_ART.y}) scale(${CHARM_ART.scale})"><image href="assets/beads/perle-5260.png" width="1600" height="2400"/><image href="assets/beads/perle-5259.png" width="1600" height="2400"/></g>${nodes}<g transform="translate(204.48 465.43)">${bead('rabbit')}</g></svg>`;
}};
})();
