/* Léna's original PNG drawings. Replace UI glyphs, never text inputs or artwork. */
(() => {
  'use strict';
  if (window.NanaDrawings) return;
  const base = document.currentScript.src;
  const url = name => new URL(`assets/drawn-ui/${name}.png`, base).href;
  const icons = {
    '←':'fleche-gauche','→':'fleche-droite','↑':'fleche-haut','↓':'fleche-bas-telecharger',
    '↗':'fleche-lien-agrandir','↶':'annuler','↷':'retablir','↻':'retourner-recommencer','⟳':'retourner-recommencer',
    '‹':'chevron-gauche','›':'chevron-droit','▶':'lecture','▷':'lecture','Ⅱ':'pause','⏸':'pause',
    '■':'arret','●':'enregistrement','＋':'ajouter','✕':'fermer-atelier','✖':'supprimer','×':'supprimer',
    '✓':'valider','✔':'valider','✎':'crayon-pinceau','✏':'crayon-pinceau','⌫':'gomme',
    '▣':'pot-packaging','▤':'fond','▦':'vue-grille','☷':'vue-liste','☰':'vue-liste',
    '⌕':'loupe-typographique','☀':'soleil','☼':'soleil-marseille','☾':'lune','☽':'lune',
    '✉':'enveloppe','⌂':'maison','▧':'image-couverture','♧':'artistes','✿':'fleur',
    '★':'etoile-pleine','✦':'etincelle-pleine','✧':'etincelle-vide','✳':'ornement-certificat',
    '♪':'note-musique','♫':'notes-musique','♩':'note-son-coupe','▂':'reseau-telephone','▰':'batterie-telephone'
  };
  const tokens = new RegExp('['+Object.keys(icons).join('')+'](?:[\\uFE0E\\uFE0F])?|\\+','gu');
  const skip = 'script,style,textarea,input,select,option,code,pre,noscript,svg,[contenteditable],.lena-icon,.nana-window-close,[data-nana-script]';
  const labels = {lecture:'Lire',pause:'Pause',arret:'Arrêter',enregistrement:'Enregistrer',ajouter:'Ajouter',supprimer:'Supprimer','fermer-atelier':'Fermer',valider:'Valider',annuler:'Annuler',retablir:'Rétablir'};
  function icon(name, glyph, doc=document) {
    const img=doc.createElement('span');
    img.className='lena-icon';
    img.style.setProperty('--lena-icon-art',`url("${url(name)}")`);
    img.setAttribute('role','img');
    img.setAttribute('aria-label',labels[name]||glyph||'');
    img.dataset.lenaIcon=name;
    return img;
  }
  function replaceText(node) {
    const parent=node.parentElement, value=node.nodeValue;
    if(!parent||!value||parent.closest(skip))return;
    tokens.lastIndex=0;if(!tokens.test(value))return;
    tokens.lastIndex=0;
    const fragment=node.ownerDocument.createDocumentFragment();let start=0,changed=false;
    for(const match of value.matchAll(tokens)){
      const glyph=match[0].replace(/[\uFE0E\uFE0F]/g,'');
      // A plus used in prose, a recipe or a numerical value is still text.
      if(glyph==='+'&&(!parent.closest('button')||!/^\s*\+\s*(?:[A-Za-zÀ-ÿ]|$)/.test(value)))continue;
      if(glyph==='×'&&!parent.closest('button,.remove,.close'))continue;
      fragment.append(node.ownerDocument.createTextNode(value.slice(start,match.index)));
      const image=icon(glyph==='+'?'ajouter':icons[glyph],glyph,node.ownerDocument);
      if(parent.closest('[aria-label]') || (parent.closest('button,a')?.textContent||value).replace(tokens,'').trim()){image.removeAttribute('aria-label');image.setAttribute('aria-hidden','true');}
      fragment.append(image);start=match.index+match[0].length;changed=true;
    }
    if(!changed)return;
    fragment.append(node.ownerDocument.createTextNode(value.slice(start)));
    node.replaceWith(fragment);
  }
  function visit(root) {
    if(root.nodeType===3){replaceText(root);return;}
    if(![1,9,11].includes(root.nodeType)||root.matches?.(skip))return;
    const doc=root.ownerDocument||root;
    const walker=doc.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(replaceText);
  }
  function fixedIcons(){
    for(const [selector,name] of [['#menu-search > svg','loupe-barre-du-haut'],['#nana-admin-trigger > svg','cadenas-atelier']]){
      document.querySelectorAll(selector).forEach(svg=>{
        const image=icon(name,'');image.setAttribute('aria-hidden','true');svg.replaceWith(image);
      });
    }
  }
  function start(){
    visit(document.body);fixedIcons();
    // Process only changed subtrees. Playback, translations and modal creation
    // can replace textContent; observing those updates keeps all states drawn.
    const observer=new MutationObserver(records=>{
      for(const record of records){
        if(record.type==='characterData')replaceText(record.target);
        else record.addedNodes.forEach(visit);
      }
      fixedIcons();
    });
    observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  }
  window.NanaDrawings={url,icon,visit};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
