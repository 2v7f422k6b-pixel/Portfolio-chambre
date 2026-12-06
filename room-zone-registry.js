/* Play room zone registry: one entry per illustrated object.
   Adds missing interactive regions without altering existing click destinations.
   The silhouettes are derived from the transparent PNG layers at runtime. */
(() => {
  const svg = document.getElementById('hotspots');
  if (!svg) return;
  const zones = [
    ['imac','iMac','imac.png','[data-open="work-zoom"]'],
    ['gabzilla','T-shirt Gabzilla','tshirt-gabzilla.png','[data-open="gabzilla"]'],
    ['marshall','Enceinte Marshall','marshall.png','[data-open="music"]'],
    ['cds','CD sur l’étagère','cds.png','[data-mv-open]'],
    ['iphone','Contact','iphone.png','[data-open="phone"]'],
    ['tamagotchi','Tamagotchi','tamagotchi.png','[data-open="tamagotchi"]'],
    ['latte','Mug latte','mug-latte.png','[data-open="latte"]'],
    ['book','Livre La Princesse Clown','tale.png','[data-open="book"]'],
    ['rilakkuma','Rilakkuma','rilakkuma.png','[data-open="do-nothing"]'],
    ['guitare','Guitare','guitare.png','[data-open="contact"]'],
    ['ring-light','Ring light','ring-light.png','[data-open="gearnews-series"]'],
    ['chat','Chat','cat.png','[data-cat-pet]'],
    ['instax','Instax','instax.png','[data-open="polaroids"]'],
    ['vase','Vase','vase.png',null],
    ['guirlande','Lampe étoiles','stars-lamp.png',null,'toggle-theme'],
    ['jelly','Jelly lamp','jelly-lamp.png',null,'toggle-theme'],
    ['crayons-1','Crayons 1','crayons-1.png',null,'coloring'],
    ['crayons-2','Crayons 2','crayons-2.png',null,'coloring'],
    ['crayons-3','Crayons 3','crayons-3.png',null,'coloring'],
    ['livres-1','Livres 1','books-1.png',null,'reading-room'],
    ['livres-2','Livres 2','books-2.png',null,'souvenues'],
    ['livres-3','Livres 3','books-3.png',null,'word-lab'],
    ['lampe-bureau','Lampe de bureau','office-lamp.png',null,'toggle-theme'],
    ['ipad','iPad','ipad.png',null],
    ['tapis','Tapis','rug.png',null,'rug-secret'],
    ['miffy','Miffy clown','miffy.png',null],
    ['bambi-lampe','Lampe Bambi','bambi-lamp.png',null,'toggle-theme'],
    ['sonny-angel','Sonny Angel','sonny-angel.png',null],
    ['bretzel','Vase bretzel','bretzel.png',null,'twist-reality'],
    // Keep 45 retired (former flower-gallery shortcut), preserving existing object IDs.
    ['cv','CV',null,'[data-cv-paper]',null,46],
    ['happy-berry','Coussin Happy Berry','happy-berry-7121.png',null,'happy-berry',47],
    ['blast','Billet de concert BLAST','happy-berry-7126.png',null,'blast',48],
    ['kero','Kéro','happy-berry-7131.png',null,'kero',49],
    ['pokeball','Pokéball',null,'[data-room-zone-id="pokeball"]',null,50],
    ['volkswagen','Van Volkswagen',null,'[data-room-zone-id="volkswagen"]',null,51],
    ['preacher-dog','Chien Preacher',null,'[data-room-zone-id="preacher-dog"]',null,52],
    ['plante-fleur','Plante suspendue',null,'[data-room-zone-id="plante-fleur"]',null,53]
  ].map(([id,label,file,selector,destination,number],i) => ({
    id,label,file,selector,destination,number:number ?? 16+i,
    element: selector ? svg.querySelector('polygon'+selector) : null,
    center: null
  }));
  // Retire only this pot; keep stable numbering and the other coloring entrances.
  zones.splice(zones.findIndex(zone=>zone.id==='crayons-1'),1);
  window.NANA_ROOM_ZONES = zones;
  for (const zone of zones) {
    if (zone.element) {
      zone.element.dataset.roomZoneId = zone.id;
      // The ring light already has a hotspot: repurpose it rather than adding an overlapping one.
      if (zone.destination === 'toggle-theme') {
        zone.element.dataset.open = 'toggle-theme';
        zone.element.setAttribute('aria-label',zone.label+' — activer ou désactiver le mode nuit');
      }
    }
  }
  const W=1670, H=942, NS='http://www.w3.org/2000/svg';
  const firstPoster=svg.querySelector('polygon[data-type="poster"]');
  const toast=document.getElementById('toast');
  let toastTimer;
  const scene = document.getElementById('play-scene');
  // Keep the supplied shelf under Kero, and both drawings above movable wall decor.
  // The mirror itself and all its editor settings remain available to the artist.
  const sakuraShelf=document.getElementById('sakura-shelf-art');
  if(sakuraShelf)svg.appendChild(sakuraShelf);
  for(const id of ['room-pokeball','room-volkswagen','room-preacher-dog','room-hanging-plant']){const object=document.getElementById(id);if(object)svg.appendChild(object);}

  // A single discovery works in either theme and persists before future pieces arrive.
  const outfitDiscoveries={'happy-berry':'gokinjo-happy-berry',blast:'nana-blast',kero:'kero-awake',volkswagen:'olive-van-started','preacher-dog':'preacher-dog'};
  scene.addEventListener('click',event=>{
    const target=event.target.closest?.('#hotspots polygon[data-room-zone-id], #room-v2-ambient [data-room-zone-id="blast"]');
    const id=target?.dataset.roomZoneId,feat=outfitDiscoveries[id];
    if(id==='plante-fleur'){event.preventDefault();event.stopImmediatePropagation();window.NanaProgress?.visit('objet/plante-fleur');return;}
    if(!feat)return;
    event.preventDefault();event.stopImmediatePropagation();
    window.NanaProgress?.visit('objet/'+id);
    if(id==='kero'&&window.NanaKeroWake){void window.NanaKeroWake.activate();return;}
    const already=window.NanaProgress?.hasFeat?.(feat);
    window.NanaProgress?.feat(feat);
    if(id==='volkswagen'||id==='happy-berry'){
      window.NanaRoomObjectMotion?.play(id,target);
      if(already)window.NanaJournal?.remindOutfit(id==='volkswagen'?'little-miss-sunshine':'gokinjo');
    }
    if(id==='preacher-dog'&&!already&&window.NanaProgress?.hasFeat?.(feat)&&toast){toast.textContent='La tenue Preacher est disponible dans le dressing.';toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.hidden=true},3000);}
  },true);
  svg.addEventListener('keydown',event=>{
    const target=event.target.closest?.('polygon[data-room-zone-id]');
    if(!['Enter',' '].includes(event.key)||(!outfitDiscoveries[target?.dataset.roomZoneId]&&target?.dataset.roomZoneId!=='plante-fleur'))return;
    event.preventDefault();event.stopImmediatePropagation();
    event.target.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));
  },true);

  // One quiet interaction for the vase: a single hand-drawn poppy petal falls.
  // No modal, message, or fortune is attached to it.
  if (scene && !document.getElementById('nana-poppy-petal-style')) {
    const style = document.createElement('style');
    style.id = 'nana-poppy-petal-style';
    style.textContent = `
      #play-scene .nana-poppy-petal {
        position: absolute; z-index: 6; width: 1.5%; height: auto;
        display: block; line-height: 0; pointer-events: none;
        transform-origin: center; opacity: 0;
        animation: nana-petal-fall 2.25s ease-in forwards;
      }
      #play-scene .nana-poppy-petal img { width:100%; height:100%; object-fit:contain; }
      /* The original red drawing turns dark blue with the rest of the night scene. */
      html[data-theme="night"] #play-scene .nana-poppy-petal img {
        filter:url(#nana-petal-night-ink);
      }
      @keyframes nana-petal-fall {
        0%   { opacity: 0; transform: translate(0,0) rotate(-20deg) scale(.85); }
        8%   { opacity: 1; }
        38%  { transform: translate(var(--petal-x1),var(--petal-y1)) rotate(78deg) scale(1); }
        72%  { opacity: 1; transform: translate(var(--petal-x2),var(--petal-y2)) rotate(160deg) scale(.98); }
        100% { opacity: 0; transform: translate(var(--petal-x3),var(--petal-y3)) rotate(280deg) scale(.9); }
      }
      @media (prefers-reduced-motion: reduce) {
        #play-scene .nana-poppy-petal { animation-duration: .7s; }
      }
    `;
    document.head.appendChild(style);
    const inks=document.createElementNS('http://www.w3.org/2000/svg','svg');
    inks.setAttribute('width','0');inks.setAttribute('height','0');
    inks.setAttribute('aria-hidden','true');inks.style.position='absolute';
    inks.innerHTML='<defs><filter id="nana-petal-night-ink" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 .20392 0 0 .00784 0 .31765 0 0 .00784 0 .27843 0 0 .20784 0 0 0 1 0"/></filter></defs>';
    scene.appendChild(inks);

  }
  function dropPoppyPetal(origin, redrawn) {
    if (!scene || !origin) return;
    const petal = document.createElement('span');
    petal.className = 'nana-poppy-petal';
    petal.setAttribute('aria-hidden', 'true');
    if (redrawn) petal.dataset.roomV2Layer = '';
    const [x,y] = origin;
    const scale = scene.getBoundingClientRect().width / W;
    petal.style.left = (x/W*100) + '%';
    petal.style.top = (y/H*100) + '%';
    const offsets = {x1:15,y1:55,x2:-12,y2:117,x3:26,y3:195};
    for (const [key,value] of Object.entries(offsets)) {
      petal.style.setProperty('--petal-'+key, (value*scale*(redrawn ? .6 : 1))+'px');
    }
    // An irregular red petal, not a new permanent element in the illustration.
    petal.innerHTML = '<img src="'+(redrawn?'assets/room-redraw/petale.webp':'assets/drawn-ui/petale-fleur.png')+'" alt="" style="width:100%;height:100%;object-fit:contain">';
    scene.appendChild(petal);
    petal.addEventListener('animationend', () => petal.remove(), {once:true});
  }

  // Every illustrated lamp (including the ring light) shares the existing Day/Night toggle.
  // Capture the action before the generic app opener; one click always flips the theme.
  svg.addEventListener('click',event=>{
    const lamp=event.target.closest?.('polygon[data-open="toggle-theme"]');
    if (!lamp) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    document.getElementById('theme-toggle')?.click();
  },true);

  // Unassigned objects keep their destination-to-define tooltip.
  scene?.addEventListener('click',event=>{
    const target=event.target.closest?.('[data-vase-petal],polygon[data-zone-pending]');
    if(!target) return;
    event.preventDefault();
    event.stopPropagation();
    const zone=zones.find(z=>z.id===target.dataset.roomZoneId);
    if(!zone) return;
    if(zone.id==='vase') {
      const origin=target.dataset.petalOrigin;
      dropPoppyPetal(origin ? origin.split(' ').map(Number) : zone.petalOrigin || zone.center, Boolean(origin));
      return;
    }
    if(!toast) return;
    toast.textContent='Zone '+zone.number+' · '+zone.label+' — destination à définir';
    toast.hidden=false;
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>{toast.hidden=true;},3000);
  },true);

  function boundsFromAlpha(img){
    const canvas=document.createElement('canvas');
    canvas.width=W;canvas.height=H;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    if(!ctx)return null;
    try {
      ctx.drawImage(img,0,0,W,H);
      const raw=ctx.getImageData(0,0,W,H).data;
      const rows=[];
      let minX=W,minY=H,maxX=-1,maxY=-1;
      // Regular row samples preserve the irregular illustrated silhouette.
      for(let y=0;y<H;y+=3){
        let left=W,right=-1;
        for(let x=0;x<W;x+=3){
          if(raw[(y*W+x)*4+3]>35){
            if(x<left)left=x;
            if(x>right)right=x;
          }
        }
        if(right>=0){
          rows.push({y,left,right});
          if(left<minX)minX=left;
          if(right>maxX)maxX=right;
          if(y<minY)minY=y;
          if(y>maxY)maxY=y;
        }
      }
      if(!rows.length)return null;
      const jump=Math.max(1,Math.ceil(rows.length/32));
      const selected=rows.filter((row,i)=>i%jump===0||i===rows.length-1);
      const clamp=(v,limit)=>Math.max(0,Math.min(v,limit));
      const left=selected.map(r=>[clamp(r.left-3,W),clamp(r.y-3,H)]);
      const right=selected.slice().reverse().map(r=>[clamp(r.right+6,W),clamp(r.y+6,H)]);
      return {
        points:[...left,...right].map(p=>p.join(',')).join(' '),
        center:[(minX+maxX)/2,(minY+maxY)/2],
        petalOrigin:[(minX+maxX)/2,minY+(maxY-minY)*.14]
      };
    }catch(_){return null;}
  }
  function broadcast(){window.dispatchEvent(new Event('nana-room-zones-ready'));}
  function loadZone(zone){
    const prepare=img=>{
      const hit=boundsFromAlpha(img);
      if(!hit)return;
      zone.center=hit.center;
      zone.petalOrigin=hit.petalOrigin;
      if(!zone.element){
        const poly=document.createElementNS(NS,'polygon');
        poly.setAttribute('points',hit.points);
        poly.setAttribute('aria-label',zone.id==='vase' ? 'Vase de coquelicots — faire tomber un pétale' : zone.destination === 'toggle-theme' ? zone.label+' — activer ou désactiver le mode nuit' : zone.destination ? zone.label+' — ouvrir '+({ 'reading-room':'La libraire vous conseille',souvenues:'Les Souvenues','word-lab':'Le laboratoire des mots',coloring:'le jeu de coloriage'}[zone.destination]||zone.label) : zone.label+' — destination à définir');
        poly.setAttribute('tabindex','0');
        if(zone.id==='happy-berry'){
          poly.setAttribute('role','button');
          poly.setAttribute('aria-label','Coussin Happy Berry — découvrir la tenue de Mikako');
        }
        if(zone.id==='blast'){
          poly.setAttribute('role','button');
          poly.setAttribute('aria-label','Billet BLAST — découvrir les tenues de Hachi et Nana');
        }
        if(zone.id==='kero'){
          poly.setAttribute('role','button');
          poly.setAttribute('aria-label','Kéro — découvrir les deux tenues Cardcaptor Sakura');
        }
        if(zone.id==='bretzel') poly.setAttribute('aria-label','Vase bretzel — Twist Reality');
        poly.dataset.roomZoneId=zone.id;
        if(zone.id==='vase') poly.dataset.vasePetal='';
        else if(zone.id==='miffy'||zone.id==='sonny-angel') {
          poly.dataset.figurineSpeech=zone.id;
          poly.setAttribute('aria-label',zone.id==='miffy' ? 'Faire parler Miffy' : 'Faire parler Sonny Angel');
        }
        else if(zone.destination) poly.dataset.open=zone.destination;
        else poly.dataset.zonePending='';
        // Figurines and vase must stay clickable, even when other object zones overlap.
        if(['vase','miffy','sonny-angel','happy-berry','blast','kero'].includes(zone.id)) svg.appendChild(poly);
        else if(firstPoster)svg.insertBefore(poly,firstPoster);
        else svg.appendChild(poly);
        zone.element=poly;
      }
      broadcast();
    };
    if(window.NanaResources){
      window.NanaResources.enqueueImage('play','assets/'+encodeURIComponent(zone.file),prepare);
      return;
    }
    const img=new Image();img.decoding='async';img.onload=()=>prepare(img);
    img.onerror=()=>{console.warn('Missing room object zone:',zone.file);};
    img.src='assets/'+encodeURIComponent(zone.file);
  }
  // Small asynchronous batches help iPad browsers under load.
  // Existing SVG hotspots already have geometry: only decode the 16 missing objects.
  const missing=zones.filter(zone=>!zone.element);
  let i=0;
  function batch(){
    const end=Math.min(i+2,missing.length);
    for(;i<end;i++)loadZone(missing[i]);
    if(i<missing.length)setTimeout(batch,140);
  }
  batch();
  broadcast();
})();


