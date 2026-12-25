(() => {
  const preview = document.body.hasAttribute('data-finale-preview');
  const room = document.getElementById('play-scene');
  if (!room) return;
  const ns = 'http://www.w3.org/2000/svg';
  const art = document.createElementNS(ns, 'svg');
  art.id = 'nana-finale';
  art.setAttribute('data-room-v2-layer', '');
  art.setAttribute('viewBox', '0 0 3072 1732');
  art.setAttribute('preserveAspectRatio', 'none');
  art.setAttribute('aria-hidden', 'true');
  art.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:16;display:none';
  const duvet = document.createElementNS(ns, 'svg');
  for (const [key, value] of Object.entries({x:735,y:1064,width:308,height:170,viewBox:'0 0 308 170',overflow:'hidden'})) duvet.setAttribute(key, value);
  const duvetAtlas = document.createElementNS(ns, 'image');
  duvetAtlas.setAttribute('href', 'assets/room-redraw/niki-lit.webp');
  duvetAtlas.setAttribute('width', '1092');
  duvetAtlas.setAttribute('height', '500');
  duvet.append(duvetAtlas);
  const sleepingEyes = document.createElementNS(ns, 'svg');
  for (const [key, value] of Object.entries({x:914,y:1188,width:66,height:24,viewBox:'0 200 66 24',overflow:'hidden'})) sleepingEyes.setAttribute(key, value);
  sleepingEyes.append(duvetAtlas.cloneNode());
  const greetingEyes = document.createElementNS(ns, 'image');
  for (const [key, value] of Object.entries({x:913,y:1182,width:71,height:32})) greetingEyes.setAttribute(key, value);
  greetingEyes.setAttribute('href', 'data:image/png;base64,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');
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('data-room-v2-layer', '');
  button.textContent = 'Nana';
  button.style.cssText = 'position:absolute;left:24%;top:41%;width:8%;height:12%;z-index:17;opacity:0';
  button.hidden = true;
  const figure = document.createElementNS(ns, 'g');
  const defs = document.createElementNS(ns, 'defs');
  defs.innerHTML = `
    <filter id="nana-finale-face-ink" filterUnits="userSpaceOnUse" x="800" y="785" width="135" height="115" color-interpolation-filters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" values="
        0 0 0 0 0
        0 0 0 0 0
        0 0 0 0 0
        0 -2.8 0 0 1.92"/>
      <feComposite in2="SourceGraphic" operator="in" result="inkMask"/>
      <feComposite in="SourceGraphic" in2="inkMask" operator="in"/>
    </filter>`;
  art.append(defs, figure);
  room.append(art, button);

  // The return-visit sleeping scene uses Léna's original bed cutouts and the
  // 18 visible exports of 25 December (IMG_8667 is entirely transparent).
  // Keep the backdrop under the room's lighting and live interaction layers.
  const sleepArt = document.createElementNS(ns, 'svg');
  sleepArt.id = 'nana-sommeil';
  sleepArt.setAttribute('data-room-v2-layer', '');
  sleepArt.setAttribute('data-nana-load-ignore', '');
  sleepArt.setAttribute('viewBox', '0 0 3072 1732');
  sleepArt.setAttribute('preserveAspectRatio', 'none');
  sleepArt.setAttribute('aria-hidden', 'true');
  sleepArt.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;display:none';
  const sleepPieces = [
    ['decor',70,679,1650,997],
    ['niki-corps',891,978,296,154],
    ['niki-tete',1024,971,165,127]
  ];
  let sleepReady, poseRequest = 0;
  let visitPose = null;
  const poseKey = 'nana-finale-last-pose-v1';
  const sleepPreview = !preview && new URLSearchParams(location.search).get('nanaPose') === 'sleep';
  function preloadSleep() {
    if (!sleepReady) {
      sleepReady = Promise.all(sleepPieces.map(async ([name,x,y,width,height]) => {
        const src = 'assets/room-redraw/nana-sommeil-' + name + '.webp';
        const bitmap = new Image();
        bitmap.src = src;
        await bitmap.decode();
        const piece = document.createElementNS(ns, 'image');
        for (const [key,value] of Object.entries({href:src,x,y,width,height})) piece.setAttribute(key,value);
        if (name === 'niki-corps') piece.classList.add('nana-sleep-cat-breath');
        return piece;
      })).then(pieces => { sleepArt.replaceChildren(...pieces); return true; })
        .catch(() => { sleepReady = null; return false; });
    }
    return sleepReady;
  }
  room.append(sleepArt);
  function hideSleep() {
    poseRequest++;
    sleepArt.style.display = 'none';
    room.classList.remove('nana-sleeping');
  }
  function rememberPose(value) {
    if (preview || sleepPreview) return;
    try { localStorage.setItem(poseKey, value); } catch {}
  }
  function restingPose() {
    if (visitPose === null) {
      try { visitPose = localStorage.getItem(poseKey) === 'sleep' ? 'seated' : 'sleep'; }
      catch { visitPose = 'sleep'; }
    }
    return visitPose;
  }
  async function showSleeping() {
    if (room.classList.contains('nana-sleeping')) return;
    const request = ++poseRequest;
    const loaded = await preloadSleep();
    if (request !== poseRequest || pending || dialog.open) return;
    if (!loaded) { visitPose = 'seated'; pose(8315); return; }
    art.style.display = 'none';
    button.hidden = true;
    sleepArt.style.display = '';
    room.classList.add('nana-finale-present', 'nana-sleeping');
    rememberPose('sleep');
  }
  function showRestingPose() {
    if (preview) { pose(8315); return; }
    if (sleepPreview || restingPose() === 'sleep') { showSleeping(); return; }
    pose(8315);
    rememberPose('seated');
  }
  const badgeStyle = document.createElement('style');
  badgeStyle.textContent = `
    @font-face {
      font-family: "Nana Finale";
      src: url("assets/fonts/nanatraceui-regular.woff2") format("woff2");
      font-display: swap;
    }
    dialog.nana-finale-dialog {
      position: fixed; inset: 0; margin: 0; padding: 0; border: 0;
      width: 100%; height: 100%; max-width: none; max-height: none;
      background: transparent; overflow: hidden;
      color: #ff173b; font-family: "Nana Finale", sans-serif;
    }
    dialog.nana-finale-dialog::backdrop { background: transparent; }
    .nana-finale-dialog .mokona-card {
      position: absolute; margin: 0; transform: translateY(-84%);
      padding: 0;
      aspect-ratio: 602 / 302; box-sizing: border-box;
      background: url("assets/mokona/8215.webp") center / 100% 100% no-repeat;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; font-size: clamp(13px, 2.1vmin, 21px); line-height: 1.15; padding: 0;
    }
    #nana-sommeil .nana-sleep-cat-breath {
      transform-origin: 1058px 1130px;
      animation: nana-sleep-breath 4.2s ease-in-out infinite;
    }
    @keyframes nana-sleep-breath {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.012, 1.035); }
    }
    html[data-theme="night"] .room-redraw-preview #nana-sommeil { filter: url(#room-v2-night-ink); }
    .nana-sleeping #room-alice-bottle-art { z-index: 4; }
    .nana-sleeping #room-ipad-accessories > :is(polygon, image[href*="8432"]),
    .nana-sleeping #room-ipad-pencil { display: none; }
    .nana-sleeping #nana-ipad-clock-layer { transform: translate(-5.989583%, 2.251732%); }
    .nana-sleeping #room-v2-ambient [data-room-zone-id="rilakkuma"] { transform: translate(-135px, -34px); }
    .nana-sleeping .mokona-bed { left: 18.88%; top: 74.48%; }
    .nana-sleeping .mokona-bed-bubble { left: 30%; top: 66%; }
    @media(prefers-reduced-motion: reduce) {
      #nana-sommeil .nana-sleep-cat-breath { animation: none; }
    }
    #nana-finale .nana-niki-breath {
      transform-origin: 915px 1250px;
      animation: nana-niki-breath 3.5s ease-in-out infinite;
    }
    @keyframes nana-niki-breath {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.012, 1.038); }
    }
    @media (prefers-reduced-motion: reduce) {
      #nana-finale .nana-niki-breath { animation: none; }
    }
    .nana-finale-dialog .nana-finale-copy {
      position: absolute; left: 43.5%; top: 50%;
      transform: translate(-50%, -50%);
      width: 63%; text-align: center;
    }
    .nana-finale-dialog .mokona-copy { display: block; width: 100%; margin: 0; }
    .nana-finale-dialog .nana-finale-copy > button {
      width: 75%; min-height: 34px; padding: 0;
      border: 0; background: transparent; color: inherit;
      font: inherit; text-decoration: underline; cursor: pointer;
    }
    .nana-finale-dialog .nana-finale-copy > button:focus-visible {
      outline: none; text-decoration-thickness: 2px;
    }
    #nana-finale .badge-sweep { animation: nana-final-badge-shine 3s ease-in-out infinite; }
    @keyframes nana-final-badge-shine {
      0% { transform: translateX(0); }
      42%, 100% { transform: translateX(175px); }
    }
    @media (prefers-reduced-motion: reduce) {
      #nana-finale .badge-sweep { animation: none; }
    }
  `;
  document.head.append(badgeStyle);
  const layers = new Map();
  function layer(id) {
    if (!layers.has(id)) {
      const img = document.createElementNS(ns, 'image');
      img.setAttribute('width', '3072');
      img.setAttribute('height', '1732');
      img.setAttribute('href', 'assets/room-redraw/nana-finale-' + id + '.png');
      if ([8324, 8325, 8326, 8327].includes(id)) img.setAttribute('filter', 'url(#nana-finale-face-ink)');
      if (id === 8318) img.classList.add('nana-niki-breath');
      layers.set(id, img);
    }
    return layers.get(id);
  }
  const figureLayers = [
    duvet, layer(8315), layer(8316), layer(8317), layer(8328), layer(8318), layer(8319),
    layer(8320), sleepingEyes, greetingEyes, layer(8322), layer(8323),
    layer(8326), layer(8327), layer(8324), layer(8325)
  ];
  for (const element of figureLayers) element.style.display = 'none';
  figure.append(...figureLayers);
  const preloaded = new Map();
  function preloadFigure() {
    for (const element of [...layers.values(), duvetAtlas, greetingEyes]) {
      const src = element.getAttribute('href');
      if (preloaded.has(src)) continue;
      const image = new Image();
      image.src = src;
      preloaded.set(src, image);
      image.decode?.().catch(() => {});
    }
  }
  function pose(body, talking = false, blink = false) {
    hideSleep();
    const ids = [body, 8328, 8318, 8319];
    if (body === 8317) ids.push(8320);
    const visible = new Set([
      duvet, ...ids.map(layer), ...(body === 8315 ? [sleepingEyes] : body === 8316 ? [greetingEyes] : []),
      layer(8322), layer(8323), layer(blink ? 8327 : 8326), layer(talking ? 8325 : 8324)
    ]);
    for (const element of figureLayers) {
      const display = visible.has(element) ? '' : 'none';
      if (element.style.display !== display) element.style.display = display;
    }
    art.style.display = '';
    button.hidden = false;
    room.classList.add('nana-finale-present');
  }
  const dialog = document.createElement('dialog');
  dialog.className = 'mokona-dialog nana-finale-dialog';
  const card = document.createElement('div');
  card.className = 'mokona-card';
  const line = document.createElement('p');
  const next = document.createElement('button');
  next.type = 'button';
  line.className = 'mokona-copy';
  const copy = document.createElement('div');
  copy.className = 'nana-finale-copy';
  copy.append(line, next);
  card.append(copy);
  dialog.append(card);
  document.body.append(dialog);
  let pending, timer, pin;
  const unlockKey = 'nana-finale-unlocked-v1';
  function nanaUnlocked() {
    try {
      return localStorage.getItem(unlockKey) === '1' ||
        JSON.parse(localStorage.getItem('nana-mokona-badges-v1'))?.includes('spare-key');
    } catch { return false; }
  }
  function rememberAppearance() {
    if (preview) return;
    try { localStorage.setItem(unlockKey, '1'); } catch {}
  }
  function positionBubble() {
    if (!dialog.open) return;
    const bounds = room.getBoundingClientRect();
    const width = Math.min(Math.max(bounds.width * .23, 236), 370, innerWidth - 20);
    const left = Math.max(10, Math.min(bounds.left + bounds.width * .315, innerWidth - width - 10));
    const top = Math.max(width * .423 + 10, Math.min(bounds.top + bounds.height * .455, innerHeight - width * .081 - 10));
    card.style.width = width + 'px';
    card.style.left = left + 'px';
    card.style.top = top + 'px';
  }
  window.addEventListener('resize', positionBubble);
  window.addEventListener('scroll', positionBubble, {capture:true, passive:true});
  function speak(body, fr, en, actionFr, actionEn, onNext) {
    const english = document.documentElement.lang === 'en';
    line.textContent = english ? en : fr;
    next.textContent = english ? actionEn : actionFr;
    next.onclick = onNext;
    clearInterval(timer);
    let frame = 0;
    pose(body, true);
    timer = setInterval(() => {
      frame++;
      pose(body, frame < 17 && frame % 2 === 0, frame % 19 === 9);
    }, 130);
    if (!dialog.open) dialog.show();
    positionBubble();
  }
  function finish() {
    if (pending) {
      const badge = pending;
      pending = null;
      if (!preview) window.NanaJournal.giveBadge(badge.id);
    }
    dialog.close();
  }
  function offer() {
    speak(8317, 'Tiens, le double des clés. Tu peux repasser quand tu veux ♡', 'Here, a spare key. Come back any time ♡', 'Prendre le badge', 'Take the badge', finish);
    const badge = pending;
    if (window.NanaBadgeArt) {
      pin = document.createElementNS(ns, 'g');
      const badgeArt = window.NanaBadgeArt(badge);
      badgeArt.setAttribute('x', '978');
      badgeArt.setAttribute('y', '1021');
      badgeArt.setAttribute('width', '92');
      badgeArt.setAttribute('height', '92');
      pin.append(badgeArt);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const bob = document.createElementNS(ns, 'animateTransform');
        const motion = {attributeName:'transform', type:'translate', values:'0 0;0 -24;0 0',
          dur:'2.4s', repeatCount:'indefinite', calcMode:'spline', keyTimes:'0;0.5;1',
          keySplines:'0.42 0 0.58 1;0.42 0 0.58 1', begin:'indefinite'};
        for (const [key, value] of Object.entries(motion)) bob.setAttribute(key, value);
        pin.append(bob);
        art.append(pin);
        bob.beginElement();
      } else {
        art.append(pin);
      }
    }
  }
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') dialog.close();
  });
  dialog.addEventListener('close', () => {
    clearInterval(timer); pending = null; figure.style.opacity = ''; card.style.opacity = '';
    dialog.style.pointerEvents = ''; pin?.remove(); pin = null;
    // The first encounter and the spare-key dialogue always end in the seated pose.
    visitPose = 'seated';
    showRestingPose();
  });
  button.onclick = () => speak(8316, 'Coucou ! Viens t’asseoir. Niki vient juste de se rendormir.', 'Hi! Come sit down. Niki just fell asleep again.', 'Fermer', 'Close', finish);
  function gpuConfetti(canvas, pieces) {
    const gl = canvas.getContext('webgl', {alpha:true, antialias:false});
    if (!gl) return null;
    const vertex = `
      attribute vec4 seed;
      attribute vec4 fall;
      attribute vec3 color;
      uniform vec2 viewport;
      uniform float elapsed;
      varying mediump vec3 tint;
      varying mediump vec4 shape;
      void main() {
        float progress = (elapsed - fall.w - (1.0 + sin(seed.x * 13.0 + .7)) * 210.0) / fall.z;
        tint = color;
        if (progress <= 0.0 || progress >= 1.0) {
          gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
          gl_PointSize = 1.0;
          shape = vec4(0.0);
          return;
        }
        float angle = fall.y * progress;
        vec2 rotation = vec2(cos(angle), sin(angle));
        vec2 origin = vec2(
          seed.x + fall.x * progress + .025 * sin(seed.z + progress * 8.0),
          1.43 * progress - .37 + seed.y * 1.24 * (1.0 - progress)
        );
        vec2 center = vec2(rotation.x - 1.45 * rotation.y, rotation.y + 1.45 * rotation.x) * seed.w * .5;
        vec2 position = origin + center / viewport;
        gl_Position = vec4(position.x * 2.0 - 1.0, 1.0 - position.y * 2.0, 0.0, 1.0);
        gl_PointSize = ceil(seed.w * 1.8 + 2.0);
        shape = vec4(rotation, gl_PointSize / seed.w, min(1.0, min(progress / .19, (1.0 - progress) / .22)));
      }
    `;
    const fragment = `
      precision mediump float;
      varying mediump vec3 tint;
      varying mediump vec4 shape;
      void main() {
        vec2 point = (gl_PointCoord - .5) * shape.z;
        vec2 local = vec2(dot(point, shape.xy), dot(point, vec2(-shape.y, shape.x)));
        vec2 edge = vec2(.5, .725) - abs(local);
        float alpha = smoothstep(-.06, .06, min(edge.x, edge.y)) * shape.w;
        gl_FragColor = vec4(tint * alpha, alpha);
      }
    `;
    const program = gl.createProgram();
    if (!program) return null;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    if (!buffer) return null;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    const data = new Float32Array(pieces.length * 11);
    pieces.forEach((piece, i) => {
      const rgb = Number.parseInt(piece.color.slice(1), 16);
      data.set([piece.x,piece.depth,piece.phase,piece.size,piece.drift,piece.turn,piece.duration,piece.delay,
        (rgb >> 16) / 255, ((rgb >> 8) & 255) / 255, (rgb & 255) / 255], i * 11);
    });
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    for (const [name, size, offset] of [['seed',4,0],['fall',4,16],['color',3,32]]) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 44, offset);
    }
    const viewport = gl.getUniformLocation(program, 'viewport');
    const elapsed = gl.getUniformLocation(program, 'elapsed');
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    return {
      draw(time, width, height) {
        gl.viewport(0, 0, width, height);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(viewport, width, height);
        gl.uniform1f(elapsed, time);
        gl.drawArrays(gl.POINTS, 0, pieces.length);
      },
      dispose() {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      }
    };
  }
  function confetti(reveal) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal();
      return;
    }
    const colors = ['#ff5984', '#ffb9d6', '#bc9bf4', '#a3dcff', '#c5e98d', '#ffe79a'];
    const pieces = Array.from({length:13000}, (_, i) => ({
      x: Math.random(), depth: Math.random(), phase: Math.random() * Math.PI * 2, size: 4 + Math.random() * 7,
      drift: (Math.random() - .5) * .32, turn: (Math.random() - .5) * 18,
      duration: 2200 + Math.random() * 2000, delay: Math.random() ** 1.5 * 1250,
      color: colors[i % colors.length]
    }));
    let rain = document.createElement('canvas');
    const gpu = gpuConfetti(rain, pieces);
    if (!gpu) rain = document.createElement('canvas');
    const paint = gpu ? null : rain.getContext('2d');
    if (!gpu && !paint) {
      reveal();
      return;
    }
    rain.setAttribute('aria-hidden', 'true');
    rain.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647';
    document.body.append(rain);
    const start = performance.now();
    let revealed = false;
    function draw(now) {
      const elapsed = now - start;
      const width = rain.clientWidth, height = rain.clientHeight;
      if (rain.width !== width) rain.width = width;
      if (rain.height !== height) rain.height = height;
      const fade = Math.min(1, Math.max(0, (elapsed - 3000) / 2650));
      rain.style.opacity = String(1 - fade * fade * (3 - 2 * fade));
      if (gpu) gpu.draw(elapsed, width, height);
      else drawConfetti2d(elapsed, width, height);
      if (!revealed && elapsed >= 3000) {
        revealed = true;
        reveal();
      }
      if (elapsed < 5650) requestAnimationFrame(draw);
      else {
        gpu?.dispose();
        rain.remove();
      }
    }
    function drawConfetti2d(elapsed, width, height) {
      paint.resetTransform();
      paint.clearRect(0, 0, width, height);
      for (const piece of pieces) {
        const wave = (1 + Math.sin(piece.x * 13 + .7)) * 210;
        const progress = (elapsed - piece.delay - wave) / piece.duration;
        if (progress < 0 || progress > 1) continue;
        const angle = piece.turn * progress;
        const cos = Math.cos(angle), sin = Math.sin(angle);
        paint.setTransform(cos, sin, -sin, cos, (piece.x + piece.drift * progress + .025 * Math.sin(piece.phase + progress * 8)) * width, (1.43 * progress - .37 + piece.depth * 1.24 * (1 - progress)) * height);
        paint.globalAlpha = Math.min(1, progress / .19, (1 - progress) / .22);
        paint.fillStyle = piece.color;
        paint.fillRect(0, 0, piece.size, piece.size * 1.45);
      }
    }
    requestAnimationFrame(draw);
  }
  function arrive(badge) {
    if (sleepPreview) return false;
    if (pending) return true;
    if (dialog.open) return false;
    pending = badge;
    preloadFigure();
    if (!preview && nanaUnlocked()) {
      offer();
      return true;
    }
    figure.style.opacity = '0';
    figure.style.willChange = 'opacity';
    card.style.opacity = '0';
    card.style.willChange = 'opacity';
    dialog.style.pointerEvents = 'none';
    speak(8316, 'Ah, t’es encore là ? Tant mieux. J’ai quelque chose pour toi.', 'Oh, you’re still here? Good. I have something for you.', 'Continuer', 'Continue', offer);
    clearInterval(timer);
    room.classList.remove('nana-finale-present');
    button.hidden = true;
    confetti(() => {
      if (!dialog.open || pending !== badge) return;
      rememberAppearance();
      figure.style.opacity = '';
      card.style.opacity = '';
      dialog.style.pointerEvents = '';
      speak(8316, 'Ah, t’es encore là ? Tant mieux. J’ai quelque chose pour toi.', 'Oh, you’re still here? Good. I have something for you.', 'Continuer', 'Continue', offer);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        figure.animate([{opacity:0}, {opacity:1}], {duration:680,easing:'ease-out'});
        card.animate([{opacity:0}, {opacity:1}], {duration:440,delay:380,fill:'backwards',easing:'ease-out'});
      }
    });
    return true;
  }
  window.NanaFinale = {arrive, restore: showRestingPose};
  if (!preview) {
    const restoreNana = () => {
      if (!pending && !dialog.open && (sleepPreview || nanaUnlocked())) showRestingPose();
    };
    const restoreSavedCompletion = () => {
      const progress = window.NanaProgress;
      if (!sleepPreview && !pending && !dialog.open && !nanaUnlocked() && progress && !progress.suppressed() &&
          (progress.fullRoom() || progress.earnedBadgeIds().includes('spare-key') || progress.snapshot().room.celebrated)) {
        rememberAppearance();
        visitPose = 'seated';
        showRestingPose();
      }
      restoreNana();
    };
    restoreNana();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', restoreSavedCompletion, {once:true});
    } else {
      restoreSavedCompletion();
    }
    window.addEventListener('pageshow', restoreSavedCompletion);
    window.addEventListener('storage', event => {
      if (event.key === unlockKey || event.key === 'nana-mokona-badges-v1') restoreNana();
    });
  }
  if (preview) {
    pose(8315);
    document.getElementById('replay-finale').onclick = () => arrive({id:'spare-key',image:{src:'assets/room-redraw/badge-8239.png',box:[1283,344,545,559],width:3072,height:1732}});
  }
})();
