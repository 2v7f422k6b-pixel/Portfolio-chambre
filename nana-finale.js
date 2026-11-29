(() => {
  const preview = document.body.hasAttribute('data-finale-preview');
  const room = document.getElementById('play-scene');
  if (!room) return;
  const ns = 'http://www.w3.org/2000/svg';
  const art = document.createElementNS(ns, 'svg');
  art.id = 'nana-finale';
  art.setAttribute('viewBox', '0 0 3072 1732');
  art.setAttribute('preserveAspectRatio', 'none');
  art.setAttribute('aria-hidden', 'true');
  art.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:16;display:none';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Nana';
  button.style.cssText = 'position:absolute;left:24%;top:41%;width:8%;height:12%;z-index:17;opacity:0';
  button.hidden = true;
  room.append(art, button);
  const layers = new Map();
  function layer(id) {
    if (!layers.has(id)) {
      const img = document.createElementNS(ns, 'image');
      img.setAttribute('width', '3072');
      img.setAttribute('height', '1732');
      img.setAttribute('href', 'assets/room-redraw/IMG_' + id + '.png');
      layers.set(id, img);
    }
    return layers.get(id);
  }
  function pose(body, talking = false, blink = false) {
    const ids = [body, 8328, 8318, 8319];
    if (body === 8316 || body === 8317) ids.push(8320);
    ids.push(8322, 8323, blink ? 8327 : 8326, talking ? 8325 : 8324);
    art.replaceChildren(...ids.map(layer), ...(pin ? [pin] : []));
    const catEyes = layers.get(8320);
    if (catEyes) catEyes.setAttribute('transform', body === 8316 ? 'translate(-1 -4)' : '');
    art.style.display = '';
    button.hidden = false;
    room.classList.add('nana-finale-present');
  }
  const dialog = document.createElement('dialog');
  dialog.style.cssText = 'max-width:min(27rem,85vw);margin:auto auto 1.5rem;border:2px solid #d51d37;border-radius:1rem;background:#fff5ed;color:#9b1731;padding:1rem;font:inherit';
  const line = document.createElement('p');
  const next = document.createElement('button');
  next.type = 'button';
  dialog.append(line, next);
  document.body.append(dialog);
  let pending, timer, pin;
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
    if (!dialog.open) dialog.showModal();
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
      pin = window.NanaBadgeArt(badge);
      pin.setAttribute('x', '1040');
      pin.setAttribute('y', '975');
      pin.setAttribute('width', '92');
      pin.setAttribute('height', '92');
      art.append(pin);
    }
  }
  dialog.addEventListener('close', () => {clearInterval(timer); pending = null; pin = null; pose(8315);});
  button.onclick = () => speak(8316, 'Coucou ! Viens t’asseoir. Niki vient juste de se rendormir.', 'Hi! Come sit down. Niki just fell asleep again.', 'Fermer', 'Close', finish);
  function arrive(badge) {
    if (dialog.open) return false;
    pending = badge;
    speak(8316, 'Ah, t’es encore là ? Tant mieux. J’ai quelque chose pour toi.', 'Oh, you’re still here? Good. I have something for you.', 'Continuer', 'Continue', offer);
    return true;
  }
  window.NanaFinale = {arrive, restore: () => pose(8315)};
  if (!preview) document.addEventListener('DOMContentLoaded', () => {
    try {
      if (JSON.parse(localStorage.getItem('nana-mokona-badges-v1'))?.includes('spare-key')) pose(8315);
    } catch {}
  });
  if (preview) {
    pose(8315);
    document.getElementById('replay-finale').onclick = () => arrive({id:'spare-key',image:{src:'assets/room-redraw/IMG_8239.png',box:[1283,344,545,559],width:3072,height:1732}});
  }
})();
