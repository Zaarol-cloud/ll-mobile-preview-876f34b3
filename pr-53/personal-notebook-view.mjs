import {createNotebookStore,notebookKey} from './personal-notebook-store.mjs';

const CSS = `
.ll-notebook,.ll-notebook *{box-sizing:border-box}
.ll-notebook button{cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.ll-notebook button:focus-visible{outline:3px solid #00aeb4;outline-offset:2px}
.ll-note-mini{position:fixed;z-index:10001;border:0;background:transparent center/100% 100% no-repeat;color:#342212;padding:0;font-family:Georgia,serif;display:grid;grid-template-rows:24% 46% 20%;align-content:center;text-align:center;padding-left:10%;padding-right:8%}
.ll-note-mini strong{font-style:italic;font-size:1em;align-self:center}
.ll-note-mini .ll-mini-digits{display:flex;flex-wrap:wrap;justify-content:center;align-content:center;font-size:1.24em;font-style:italic;line-height:1.1}
.ll-note-mini .ll-mini-digits span{flex:0 0 20%;height:50%;display:grid;place-items:center}
.ll-note-mini small{font-family:Arial,sans-serif;font-size:.72em;align-self:center;transform:translateY(-4px)}
.ll-note-struck{color:#8a6a43;text-decoration:line-through;text-decoration-thickness:1.5px;text-decoration-color:#745433}
.ll-note-target{position:fixed;z-index:10000;padding:0;border:0;background:transparent;touch-action:none}
.ll-note-marker{position:fixed;z-index:9999;pointer-events:none;border:3px solid #00e1df;border-radius:8px;box-shadow:0 0 0 1px #063f43,0 0 7px #00d4d1}
.ll-note-marker:before{content:'';position:absolute;left:50%;top:-18px;transform:translateX(-50%);border-left:9px solid transparent;border-right:9px solid transparent;border-top:12px solid #00e1df;filter:drop-shadow(0 1px 1px #12565b)}
dialog.ll-notebook{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#123b49;color:#352312;overflow:hidden;overscroll-behavior:contain}
dialog.ll-notebook::backdrop{background:#123b49}
.ll-note-book{position:relative;width:100%;max-width:480px;--note-inset-left:10vw;--note-inset-right:7vw;height:100%;min-height:100%;display:flex;flex-direction:column;margin:0 auto;padding:max(12px,calc(6.7dvh - 26px)) var(--note-inset-right) 12px var(--note-inset-left);background:center/100% 100% no-repeat;font-family:Georgia,serif}
.ll-note-content{min-height:0;flex:1 1 auto;overflow-y:auto;overscroll-behavior:contain;padding-right:2px}
.ll-note-footer{display:flex;justify-content:flex-end;flex:0 0 64px;padding-top:12px}
.ll-note-title{flex:0 0 52px;height:52px;width:calc(100% + var(--note-inset-left) + var(--note-inset-right));margin:0 calc(-1 * var(--note-inset-right)) 16px calc(-1 * var(--note-inset-left));padding:0 56px;display:flex;align-items:center;justify-content:center;color:#fff2cd;text-shadow:0 2px 2px #071e28;font-size:clamp(22px,6.8vw,32px);white-space:nowrap}
.ll-note-settings{text-align:center;font:bold 15px/1.45 Arial,sans-serif;margin:0 0 12px;padding:0 8px 10px;border-bottom:1px solid #b58c49}
.ll-note-factor{display:block;font-family:Georgia,serif;font-size:19px;padding-top:3px}
.ll-note-help{text-align:center;font:14px/1.35 Arial,sans-serif;margin:0 2px 14px}
.ll-note-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.ll-note-card{height:70px;min-width:0;padding:5px 4px;border:1.5px solid #b98b3a;border-radius:10px;background:linear-gradient(145deg,#fff5d2dd,#f3d69099);color:#342211;box-shadow:0 2px 2px #88551338;font-family:Georgia,serif}
.ll-note-card[aria-pressed=true]{background:linear-gradient(145deg,#e6fff0,#93dccd);border:2px solid #008e91;box-shadow:0 0 0 1px #00666a}
.ll-note-card strong{display:block;font-size:15px;line-height:18px;margin-bottom:2px;white-space:nowrap}
.ll-note-card-digits{display:flex;flex-wrap:wrap;justify-content:center;gap:1px;font-size:16px;line-height:16px;font-style:italic;min-height:32px;align-content:center}
.ll-note-card-digits span{flex:0 0 calc(20% - 1px);text-align:center}
.ll-note-edit-title{text-align:center;margin:12px 0 8px;font-size:19px;line-height:22px}
.ll-note-editor{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.ll-note-digit{min-width:0;min-height:46px;padding:4px;border:1.5px solid #b58732;border-radius:10px;background:linear-gradient(145deg,#fff8dc,#f4d895);font:italic 29px Georgia,serif;color:#302010;box-shadow:0 2px 2px #88551338}
.ll-note-digit.ll-note-struck{color:#8a6a43}
.ll-note-save{text-align:center;font:13px/1.4 Arial,sans-serif;min-height:19px;margin:8px 2px}
.ll-note-reset{display:block;min-height:36px;margin:0 auto 8px;padding:6px 16px;border:1px solid #a07835;border-radius:14px;background:#f8e5b4;color:#45301c;font:15px Georgia,serif}
.ll-note-close{flex:0 0 52px;width:52px;height:52px;min-height:52px;padding:0;border:0;border-radius:50%;background:transparent center/100% 100% no-repeat;font-size:0;filter:drop-shadow(0 2px 2px #071e2870)}
.ll-note-toast{position:fixed;z-index:10005;padding:8px 12px;border:1px solid #b99b56;border-radius:9px;background:#fff2d8;color:#382713;text-align:center;font:14px/1.3 Arial,sans-serif;pointer-events:none;box-shadow:0 2px 8px #0005}
@media(min-width:430px){.ll-note-book{--note-inset-left:43px;--note-inset-right:30px}}
@media(max-width:340px){.ll-note-title{font-size:25px}.ll-note-card{padding-left:2px;padding-right:2px}.ll-note-card strong{font-size:14px}.ll-note-card-digits{font-size:14px}.ll-note-settings{font-size:14px}.ll-note-factor{font-size:18px}}
`;

export function createNotebookView({databaseName,uid,onModalChange=()=>{},storage}) {
  const store=createNotebookStore(storage?{storage}:{});
  let scene=null,owner=null,chest=null,notes=null,root=null,mini=null,marker=null,dialog=null,toast=null,style=null,targets=[],cards=[],digitButtons=[],saveText=null,editTitle=null,miniDigits=[],miniTitle=null,miniCaption=null,lastSignature='',blocked=false;
  const en=()=>scene?.getGame().__lockLootI18n?.language==='en';
  const label=(de,english)=>en()?english:de;
  const positionTitle=i=>label('Stelle ','Position ')+(i+1);
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  const stop=e=>e.stopPropagation();
  function isolate(node) { for(const type of ['pointerdown','pointerup','pointermove','pointercancel','mousedown','mouseup','mousemove','touchstart','touchend','touchmove','touchcancel','click','dblclick','keydown','keyup','contextmenu'])node.addEventListener(type,stop); }
  function activate(button,action,capture=false) {
    const run=()=>{if(!scene?.getGame().__lockLootHelp?.blocksInput(scene))action();};
    let pointer=null;
    button.type='button';
    if(!capture){button.addEventListener('click',e=>{e.stopPropagation();run();});return;}
    button.addEventListener('pointerdown',e=>{e.stopPropagation();if(!e.isPrimary||e.button!==0)return;e.preventDefault();pointer=e.pointerId;button.setPointerCapture(e.pointerId);});
    button.addEventListener('pointerup',e=>{e.stopPropagation();e.preventDefault();if(pointer!==e.pointerId)return;pointer=null;const r=button.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)run();});
    button.addEventListener('pointercancel',()=>{pointer=null;});button.addEventListener('lostpointercapture',()=>{pointer=null;});
    button.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();if(e.detail===0)run();});
    for(const type of ['mousedown','mouseup','touchstart','touchend','touchcancel','contextmenu'])button.addEventListener(type,e=>{e.stopPropagation();if(e.cancelable)e.preventDefault();},{passive:false});
  }
  function art(name) {const r=gdjs.projectData.resources.resources.find(r=>r.name===name&&r.kind==='image');if(!r)throw Error('NOTEBOOK_ART_MISSING');return new URL(r.file,document.baseURI).href;}
  function render() {
    if(!notes)return;
    miniTitle.textContent=positionTitle(notes.selected);
    miniCaption.textContent=label('Antippen: alle Notizen','Tap: all notes');
    mini.setAttribute('aria-label',positionTitle(notes.selected)+'. '+label('Alle Notizen öffnen','Open all notes'));
    // Remaining candidates keep numeric order, centered in rows of at most five.
    miniDigits.forEach((e,d)=>{e.textContent=String(d);e.style.display=notes.masks[notes.selected]&(1<<d)?'':'none';});
    if(!notes.masks[notes.selected]){miniDigits[0].textContent='—';miniDigits[0].style.display='';}
    for(let i=0;i<cards.length;i++){
      const card=cards[i];card.setAttribute('aria-pressed',String(i===notes.selected));card.setAttribute('aria-label',positionTitle(i));card.firstChild.textContent=en()?'Pos. '+(i+1):positionTitle(i);
      const digits=card.lastChild;digits.replaceChildren();for(let d=0;d<10;d++)if(notes.masks[i]&(1<<d))digits.append(el('span','',String(d)));
      if(!notes.masks[i]){digits.style.display='block';digits.textContent='—';}else digits.style.display='';
    }
    if(editTitle)editTitle.textContent=positionTitle(notes.selected)+' '+label('bearbeiten','notes');
    digitButtons.forEach((button,d)=>{const allowed=!!(notes.masks[notes.selected]&(1<<d));button.classList.toggle('ll-note-struck',!allowed);button.setAttribute('aria-pressed',String(allowed));button.setAttribute('aria-label',d+' – '+label(allowed?'streichen':'wieder zulassen',allowed?'cross out':'restore'));});
    if(saveText)saveText.textContent=notes.warning?label('Speichern nicht möglich. Notizen gelten nur in dieser Sitzung.','Storage unavailable. Notes last for this session only.'):label('Änderungen werden gespeichert.','Changes are saved.');
  }
  function select(index) {if(blocked||!owner)return;notes=store.select(owner,index);render();layout();}
  function close(restoreFocus=false) {if(!dialog)return;const old=dialog;dialog=null;old.close();old.remove();cards=[];digitButtons=[];saveText=null;editTitle=null;onModalChange(false);if(restoreFocus)mini?.focus({preventScroll:true});else mini?.blur();}
  function open() {
    if(dialog||blocked||!owner)return;
    notes=store.read(owner);
    dialog=el('dialog','ll-notebook');dialog.dataset.lockLootNotebook='dialog';dialog.lang=en()?'en':'de';dialog.setAttribute('aria-label',label('Meine Notizen','My notes'));isolate(dialog);
    const book=el('section','ll-note-book');book.style.backgroundImage=`url("${art('notebook_full_20261127.png')}")`;
    const title=el('h1','ll-note-title',label('Meine Notizen','My notes'));
    const settings=el('div','ll-note-settings');settings.textContent=scene.getGame().__lockLootI18n.t('personal.profile_'+chest.selection.profileId)+' · '+chest.selection.codeLength+label(' Stellen · ',' digits · ')+chest.selection.packageCount+label(' Pakete',' packs');
    settings.append(el('span','ll-note-factor',label('Schatzfaktor ×','Treasure multiplier ×')+chest.selection.factors.total));
    const help=el('p','ll-note-help',label('Stelle wählen, Ziffern merken oder streichen.','Choose a position. Keep or cross out digits.'));
    const grid=el('div','ll-note-cards');
    cards=Array.from({length:owner.codeLength},(_,i)=>{const b=el('button','ll-note-card');b.dataset.notePosition=String(i);b.append(el('strong'),el('span','ll-note-card-digits'));activate(b,()=>select(i));grid.append(b);return b;});
    editTitle=el('h2','ll-note-edit-title');const editor=el('div','ll-note-editor');
    digitButtons=Array.from({length:10},(_,d)=>{const b=el('button','ll-note-digit',String(d));b.dataset.noteDigit=String(d);activate(b,()=>{notes=store.toggle(owner,notes.selected,d);render();});editor.append(b);return b;});
    saveText=el('p','ll-note-save');saveText.setAttribute('aria-live','polite');
    const reset=el('button','ll-note-reset',label('Stelle zurücksetzen','Reset this position'));activate(reset,()=>{notes=store.reset(owner,notes.selected);render();});
    const back=el('button','ll-note-close',label('Zurück zur Kiste','Back to the chest'));back.dataset.noteClose='';back.setAttribute('aria-label',back.textContent);back.style.backgroundImage=`url("${art('training_back_button.png')}")`;activate(back,()=>close());
    const content=el('div','ll-note-content');content.dataset.noteContent='';content.append(settings,help,grid,editTitle,editor,saveText,reset);const footer=el('footer','ll-note-footer');footer.append(back);book.append(title,content,footer);dialog.append(book);document.body.append(dialog);
    dialog.addEventListener('cancel',e=>{e.preventDefault();close(true);});onModalChange(true);render();dialog.tabIndex=-1;dialog.showModal();dialog.focus({preventScroll:true});dialog.scrollTop=0;content.scrollTop=0;
  }
  function mount() {
    style=el('style');style.textContent=CSS;document.head.append(style);
    root=el('div','ll-notebook');root.dataset.lockLootNotebook='gameplay';root.style.pointerEvents='none';isolate(root);document.body.append(root);
    mini=el('button','ll-note-mini');mini.style.pointerEvents='auto';mini.style.backgroundImage=`url("${art('notebook_mini_20261127.png')}")`;
    miniTitle=el('strong');const digits=el('span','ll-mini-digits');miniDigits=Array.from({length:10},(_,i)=>{const s=el('span','',String(i));digits.append(s);return s;});miniCaption=el('small');mini.append(miniTitle,digits,miniCaption);activate(mini,open,true);root.append(mini);
    marker=el('div','ll-note-marker');root.append(marker);
    targets=Array.from({length:owner.codeLength},(_,i)=>{const b=el('button','ll-note-target');b.style.pointerEvents='auto';b.dataset.noteSelect=String(i);b.setAttribute('aria-label',label('Notizen für Stelle ','Notes for position ')+(i+1));activate(b,()=>select(i),true);root.append(b);return b;});
    toast=el('div','ll-note-toast');toast.setAttribute('role','status');root.append(toast);
  }
  function layout() {
    if(!root||!scene)return;
    const game=scene.getGame(),r=game.getRenderer().getCanvas().getBoundingClientRect(),sx=r.width/game.getGameResolutionWidth(),sy=r.height/game.getGameResolutionHeight();
    const place=(node,x,y,w,h)=>Object.assign(node.style,{left:(r.left+x*sx)+'px',top:(r.top+y*sy)+'px',width:w*sx+'px',height:h*sy+'px'});
    place(mini,48,992,540,218);mini.style.fontSize=(33*sx)+'px';miniCaption.style.fontSize=Math.max(11,24*sx)+'px';mini.style.paddingLeft=(54*sx)+'px';mini.style.paddingRight=(43*sx)+'px';
    const slots=scene.getObjects('DigitSlot');
    const layer=scene.getLayer('Interaction');
    targets.forEach((button,i)=>{const slot=slots[i];if(!slot||slot.isHidden()){button.hidden=true;return;}button.hidden=false;const a=layer.convertInverseCoords(slot.getX(),slot.getY()-55),b=layer.convertInverseCoords(slot.getX()+slot.getWidth(),slot.getY()-9);place(button,a[0],a[1],b[0]-a[0],b[1]-a[1]);});
    const slot=slots[notes.selected];marker.hidden=!slot||slot.isHidden();if(slot){const a=layer.convertInverseCoords(slot.getX()-3,slot.getY()-3),b=layer.convertInverseCoords(slot.getX()+slot.getWidth()+3,slot.getY()+slot.getHeight()+3);place(marker,a[0],a[1],b[0]-a[0],b[1]-a[1]);}
    toast.style.left=(r.left+25*sx)+'px';toast.style.top=(r.bottom-6*sy)+'px';toast.style.transform='translateY(-100%)';toast.style.width=(550*sx)+'px';
  }
  function leave(next) {if(next&&next!==scene)return;close();root?.remove();style?.remove();root=mini=marker=toast=style=null;targets=[];miniDigits=[];scene=null;owner=null;notes=null;chest=null;lastSignature='';}
  function tick(next,state,{blocked:externalBlocked=false,message=''}={}) {
    if(!next||next.getName()!=='TrainingScene'||state?.phase==='closed'||!state?.chest){leave();return;}
    const identity={databaseName,uid,chestId:state.chest.chestId,codeLength:state.chest.selection.codeLength};
    if(scene!==next||!owner||notebookKey(owner)!==notebookKey(identity)){leave();scene=next;owner=identity;chest=state.chest;notes=store.read(owner);mount();render();}
    const help=scene.getGame().__lockLootHelp,helpBlocked=!!help?.blocksInput(scene);
    blocked=externalBlocked||helpBlocked||state.phase!=='ready';chest=state.chest;
    if((externalBlocked||state.phase!=='ready'||helpBlocked&&!help.hostsModal?.(scene,'notebook'))&&dialog)close();root.hidden=externalBlocked;
    mini.disabled=blocked;targets.forEach(b=>b.disabled=blocked);
    const signature=en()+':'+JSON.stringify(notes);if(signature!==lastSignature){render();lastSignature=signature;}
    toast.textContent=message||(notes.warning?label('Notizen werden nur für diese Sitzung gespeichert.','Notes are saved only for this session.'):'');toast.hidden=!toast.textContent||externalBlocked||!!dialog;
    layout();
  }
  const storageChanged=e=>{if(owner&&e.key===notebookKey(owner)){notes=store.read(owner);render();}};
  window.addEventListener('storage',storageChanged);
  return Object.freeze({tick,leave,get open(){return !!dialog;},dispose(){leave();window.removeEventListener('storage',storageChanged);}});
}
