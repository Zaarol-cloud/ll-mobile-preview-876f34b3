gdjs.ShopSzeneCode = {};
gdjs.ShopSzeneCode.localVariables = [];
gdjs.ShopSzeneCode.idToCallbackMap = new Map();
gdjs.ShopSzeneCode.GDShopBackgroundObjects1= [];
gdjs.ShopSzeneCode.GDShopBackgroundObjects2= [];
gdjs.ShopSzeneCode.GDShopTabCookiesObjects1= [];
gdjs.ShopSzeneCode.GDShopTabCookiesObjects2= [];
gdjs.ShopSzeneCode.GDShopTabLockpicksObjects1= [];
gdjs.ShopSzeneCode.GDShopTabLockpicksObjects2= [];
gdjs.ShopSzeneCode.GDShopCardFrameObjects1= [];
gdjs.ShopSzeneCode.GDShopCardFrameObjects2= [];
gdjs.ShopSzeneCode.GDShopCardIconObjects1= [];
gdjs.ShopSzeneCode.GDShopCardIconObjects2= [];
gdjs.ShopSzeneCode.GDShopPremiumPanelObjects1= [];
gdjs.ShopSzeneCode.GDShopPremiumPanelObjects2= [];
gdjs.ShopSzeneCode.GDShopPremiumBadgeObjects1= [];
gdjs.ShopSzeneCode.GDShopPremiumBadgeObjects2= [];
gdjs.ShopSzeneCode.GDShopBackButtonObjects1= [];
gdjs.ShopSzeneCode.GDShopBackButtonObjects2= [];
gdjs.ShopSzeneCode.GDShopTitleTextObjects1= [];
gdjs.ShopSzeneCode.GDShopTitleTextObjects2= [];
gdjs.ShopSzeneCode.GDShopTabCookiesTextObjects1= [];
gdjs.ShopSzeneCode.GDShopTabCookiesTextObjects2= [];
gdjs.ShopSzeneCode.GDShopTabLockpicksTextObjects1= [];
gdjs.ShopSzeneCode.GDShopTabLockpicksTextObjects2= [];
gdjs.ShopSzeneCode.GDShopCardTitleTextObjects1= [];
gdjs.ShopSzeneCode.GDShopCardTitleTextObjects2= [];
gdjs.ShopSzeneCode.GDShopCardQuantityTextObjects1= [];
gdjs.ShopSzeneCode.GDShopCardQuantityTextObjects2= [];
gdjs.ShopSzeneCode.GDShopCardPriceTextObjects1= [];
gdjs.ShopSzeneCode.GDShopCardPriceTextObjects2= [];
gdjs.ShopSzeneCode.GDShopCardBonusTextObjects1= [];
gdjs.ShopSzeneCode.GDShopCardBonusTextObjects2= [];
gdjs.ShopSzeneCode.GDShopPremiumTitleTextObjects1= [];
gdjs.ShopSzeneCode.GDShopPremiumTitleTextObjects2= [];
gdjs.ShopSzeneCode.GDShopPremiumBodyTextObjects1= [];
gdjs.ShopSzeneCode.GDShopPremiumBodyTextObjects2= [];
gdjs.ShopSzeneCode.GDShopPremiumPriceTextObjects1= [];
gdjs.ShopSzeneCode.GDShopPremiumPriceTextObjects2= [];
gdjs.ShopSzeneCode.GDShopPremiumStatusTextObjects1= [];
gdjs.ShopSzeneCode.GDShopPremiumStatusTextObjects2= [];
gdjs.ShopSzeneCode.GDShopStatusTextObjects1= [];
gdjs.ShopSzeneCode.GDShopStatusTextObjects2= [];
gdjs.ShopSzeneCode.GDShopCalendarButtonObjects1= [];
gdjs.ShopSzeneCode.GDShopCalendarButtonObjects2= [];
gdjs.ShopSzeneCode.GDShopCalendarButtonTextObjects1= [];
gdjs.ShopSzeneCode.GDShopCalendarButtonTextObjects2= [];
gdjs.ShopSzeneCode.GDShopBackButtonTextObjects1= [];
gdjs.ShopSzeneCode.GDShopBackButtonTextObjects2= [];
gdjs.ShopSzeneCode.GDStagingBadgeObjects1= [];
gdjs.ShopSzeneCode.GDStagingBadgeObjects2= [];
gdjs.ShopSzeneCode.GDResourceHudCookieFrameObjects1= [];
gdjs.ShopSzeneCode.GDResourceHudCookieFrameObjects2= [];
gdjs.ShopSzeneCode.GDResourceHudLockpickFrameObjects1= [];
gdjs.ShopSzeneCode.GDResourceHudLockpickFrameObjects2= [];
gdjs.ShopSzeneCode.GDResourceHudCookieIconObjects1= [];
gdjs.ShopSzeneCode.GDResourceHudCookieIconObjects2= [];
gdjs.ShopSzeneCode.GDResourceHudLockpickIconObjects1= [];
gdjs.ShopSzeneCode.GDResourceHudLockpickIconObjects2= [];
gdjs.ShopSzeneCode.GDResourceHudCookiesTextObjects1= [];
gdjs.ShopSzeneCode.GDResourceHudCookiesTextObjects2= [];
gdjs.ShopSzeneCode.GDResourceHudLockpicksTextObjects1= [];
gdjs.ShopSzeneCode.GDResourceHudLockpicksTextObjects2= [];


gdjs.ShopSzeneCode.userFunc0x1036ce8 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Keep the existing 720x1280 shop complete on tall phones; restore all shared state on leave.
const shopFitGame=runtimeScene.getGame();
if(!runtimeScene.__lockLootShopFit){
  const canvas=shopFitGame.getRenderer().getCanvas();
  const remember=(element,keys)=>Object.fromEntries(keys.map(key=>[key,{value:element.style.getPropertyValue(key),priority:element.style.getPropertyPriority(key)}]));
  const restore=(element,saved)=>{for(const [key,value] of Object.entries(saved)){if(value.value)element.style.setProperty(key,value.value,value.priority);else element.style.removeProperty(key);}};
  const state={scene:runtimeScene,canvas,resolution:{width:shopFitGame.getGameResolutionWidth(),height:shopFitGame.getGameResolutionHeight(),adapt:shopFitGame.getAdaptGameResolutionAtRuntime()},canvasStyle:remember(canvas,['width','height','left','top','position']),htmlStyle:remember(document.documentElement,['background','background-color']),bodyStyle:remember(document.body,['background','background-color'])};
  state.restore=()=>{restore(canvas,state.canvasStyle);restore(document.documentElement,state.htmlStyle);restore(document.body,state.bodyStyle);shopFitGame.setGameResolutionSize(state.resolution.width,state.resolution.height);shopFitGame.setAdaptGameResolutionAtRuntime(state.resolution.adapt);};
  runtimeScene.__lockLootShopFit=state;shopFitGame.__lockLootShopFit=state;
  if(!shopFitGame.__lockLootShopFitCleanup){
    gdjs.registerRuntimeSceneUnloadingCallback(scene=>{const active=shopFitGame.__lockLootShopFit;if(active?.scene===scene){active.restore();delete scene.__lockLootShopFit;shopFitGame.__lockLootShopFit=null;}});
    shopFitGame.__lockLootShopFitCleanup=true;
  }
}
shopFitGame.setAdaptGameResolutionAtRuntime(false);
if(shopFitGame.getGameResolutionWidth()!==720||shopFitGame.getGameResolutionHeight()!==1280)shopFitGame.setGameResolutionSize(720,1280);
const shopFitScale=Math.min(window.innerWidth/720,window.innerHeight/1280),shopFitWidth=Math.max(1,Math.floor(720*shopFitScale)),shopFitHeight=Math.max(1,Math.floor(1280*shopFitScale));
const shopFitStyle={position:'fixed',left:Math.floor((window.innerWidth-shopFitWidth)/2)+'px',top:Math.floor((window.innerHeight-shopFitHeight)/2)+'px',width:shopFitWidth+'px',height:shopFitHeight+'px'};
for(const [key,value] of Object.entries(shopFitStyle))runtimeScene.__lockLootShopFit.canvas.style.setProperty(key,value,'important');
for(const element of [document.documentElement,document.body]){element.style.setProperty('background','#170d06','important');element.style.setProperty('background-color','#170d06','important');}
};
gdjs.ShopSzeneCode.userFunc0x10e2820 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Local first-visit help: separate preferences, never resource actions.
const game = runtimeScene.getGame();
if (!game.__lockLootHelp) {
  const createHelpPreferences = function createHelpPreferences(storage) {
  const key = 'lockloot.help.v1';
  const ids = new Set(['menu', 'selection', 'crew', 'crewCode', 'notebook', 'training', 'solution', 'journal', 'calendar', 'shop']);
  const statuses = new Set(['seen', 'skipped', 'completed']);
  let available = true, menus = {};
  try {
    const raw = storage().getItem(key);
    if (raw) {
      let value; try { value = JSON.parse(raw); } catch {}
      if (value?.schemaVersion === 1 && value.menus && typeof value.menus === 'object' && !Array.isArray(value.menus)) {
        for (const [id, status] of Object.entries(value.menus)) if (ids.has(id) && statuses.has(status)) menus[id] = status;
      }
    }
  } catch { available = false; }
  function mark(id, status) {
    if (!ids.has(id) || !statuses.has(status)) throw Error('HELP_PREFERENCE_INVALID');
    if (menus[id] === status) return;
    menus[id] = status;
    if (available) try { storage().setItem(key, JSON.stringify({schemaVersion: 1, menus})); } catch { available = false; }
  }
  return Object.freeze({key, mayAuto: id => available && ids.has(id) && !menus[id], status: id => menus[id] || null,
    seen(id) { if (!menus[id]) mark(id, 'seen'); }, skip: id => { if (menus[id] !== 'completed') mark(id, 'skipped'); }, complete: id => mark(id, 'completed')});
};
  const createFirstVisitHelp = function createFirstVisitHelp({game, gdjs, storage = () => window.localStorage, now = () => Date.now()}) {
  const prefs = createHelpPreferences(storage), sceneIds = {MainMenu: 'menu', PersonalSelectionScene: 'selection', TrainingScene: 'training', SolutionScene: 'solution', JournalScene: 'journal', TreasureCalendarScene: 'calendar', ShopSzene: 'shop'};
  const guardedScenes = new Set(['TrainingScene','SolutionScene','JournalScene','TreasureCalendarScene','ShopSzene']);
  let current = null, menu = null, host = null, root = null, bubble = null, highlight = null, pointer = null, entry = null;
  let title = null, body = null, counter = null, next = null, skip = null, index = 0, releaseUntil = 0, disposed = false;
  const en = () => game.__lockLootI18n?.language === 'en';
  const art = name => { const resource = gdjs.projectData.resources.resources.find(r => r.name === name && r.kind === 'image'); return resource ? new URL(resource.file, document.baseURI).href : ''; };
  const tr = (de, english) => en() ? english : de;
  const style = (node, values) => Object.assign(node.style, values);
  function blocksInput(scene) { return !disposed && (!!root && current === scene || now() < releaseUntil); }
  function flag(scene) { if (scene && guardedScenes.has(scene.getName())) scene.getVariables().get('HelpInputBlocked').setNumber(blocksInput(scene) ? 1 : 0); }
  function close() {
    if (!root) return;
    root.remove(); root = bubble = highlight = pointer = null;
    releaseUntil = Math.max(releaseUntil, now() + 200); flag(current);
    if (entry?.isConnected) { entry.hidden = false; entry.focus({preventScroll: true}); }
  }
  function leave() { close(); entry?.remove(); entry = null; current = null; menu = null; host = null; }
  function rect(name) {
    if (typeof name !== 'string') return null;
    if (name.startsWith('dom:')) {
      const node = document.querySelector(name.slice(4));
      if (!node || node.hidden || !node.getClientRects().length) return null;
      const r = node.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.x >= 0 && r.y >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 ? {x:r.x,y:r.y,width:r.width,height:r.height} : null;
    }
    const object = current?.getObjects(name)[0];
    if (!object || object.isHidden()) return null;
    const canvas = game.getRenderer().getCanvas().getBoundingClientRect();
    const sx = canvas.width / game.getGameResolutionWidth(), sy = canvas.height / game.getGameResolutionHeight();
    let ox = object.getDrawableX?.() ?? object.getX(), oy = object.getDrawableY?.() ?? object.getY(), ow=object.getWidth(), oh=object.getHeight();
    if (object.getLayer() === 'Interaction') { const layer=current.getLayer('Interaction'), a=layer.convertInverseCoords(ox,oy), b=layer.convertInverseCoords(ox+ow,oy+oh); ox=a[0]; oy=a[1]; ow=b[0]-a[0]; oh=b[1]-a[1]; }
    const r = {x: canvas.left + ox * sx, y: canvas.top + oy * sy, width: ow * sx, height: oh * sy};
    return r.width > 0 && r.height > 0 && r.x >= 0 && r.y >= 0 && r.x + r.width <= innerWidth + 1 && r.y + r.height <= innerHeight + 1 ? r : null;
  }
  function context(scene) {
    const notebook = document.querySelector('dialog[data-lock-loot-notebook="dialog"][open]');
    if (scene.getName()==='TrainingScene' && notebook) return {menu:'notebook',host:notebook};
    const crew=document.querySelector('[data-lock-loot-crew-dialog]');
    if (crew && ['TrainingScene','PersonalSelectionScene'].includes(scene.getName())) return {menu:crew.dataset.lockLootCrewDialog==='code'?'crewCode':'crew',host:crew};
    return {menu:sceneIds[scene.getName()]||null,host:null};
  }
  function revealTarget() { const target=steps()[index]?.target; if (host && target?.startsWith('dom:')) document.querySelector(target.slice(4))?.scrollIntoView({block:'center',inline:'nearest'}); }
  function steps() {
    if (menu === 'notebook') return [
      {target:'dom:[data-note-position="0"]',title:tr('Notizen je Stelle','Notes for each position'),text:tr('Wähle die Stelle, für die du dir mögliche Ziffern merken möchtest.','Choose the code position whose possible digits you want to track.')},
      {target:'dom:[data-note-digit="0"]',title:tr('Ziffern streichen','Cross out digits'),text:tr('Tippe eine Ziffer an, um sie zu streichen. Ein weiterer Tipp lässt sie wieder zu.','Tap a digit to cross it out. Tap it again to allow it.')},
      {target:'dom:.ll-note-save',title:tr('Für diese Kiste','For this chest'),text:tr('Die Notizen gehören zu dieser Kiste. Sie ändern deinen eingegebenen Code nicht.','These notes belong to this chest. They do not change the code you have entered.')}
    ];
    if (menu === 'crew') return [
      {target:'dom:[data-crew-action="create"]',title:tr('Deine eigene Crew','Your own crew'),text:tr('Wähle dies, um eine eigene Crew vorzubereiten. Nach dem Start teilst du ihren Code mit deinen Freunden.','Choose this to prepare your own crew. After starting, share its code with your friends.')},
      {target:'dom:[data-crew-input]',title:tr('Bei Freunden mitspielen','Join your friends'),text:tr('Gib hier den Crew-Code deiner Freunde ein. Übernimm den Code und tippe danach auf „Starten“.','Enter your friends’ crew code here. Use the code, then tap Start to join their chest.')}
    ];
    if (menu === 'crewCode') return [
      {target:'dom:[data-crew-code="public"]',title:tr('Eure gemeinsame Kiste','Your shared chest'),text:tr('Mit diesem Crew-Code spielen deine Freunde denselben Code. Jeder löst die Kiste für sich.','This crew code gives your friends the same puzzle code. Each player solves the chest independently.')},
      {target:'dom:[data-crew-action="copy"]',title:tr('Freunde einladen','Invite friends'),text:tr('Kopiere den Crew-Code und schicke ihn deinen Freunden.','Copy the crew code and send it to your friends.')}
    ];
    if (menu === 'menu') return [{target:'MainMenuPlayButton', title:tr('Dein Abenteuer','Your adventure'), text:tr('Mit „Spielen“ startest du eine Kiste oder setzt deine aktive Kiste fort.','Play starts a chest or continues the one you are already solving.')}];
    if (menu === 'training') return [
      {target:'parrot',title:tr('Hinweise kaufen','Get hints'),text:tr('Beim Papagei kaufst du je 2 Hinweise für 1 Keks.','The parrot sells 2 hints for 1 cookie per package.')},
      {target:'digit0',title:tr('Den Code einstellen','Set the code'),text:tr('Tippe eine Ziffer an, um sie zu ändern. Stelle so deinen vermuteten Code ein.','Tap a digit to change it. Set the code you think opens the chest.')},
      {target:'Lock_Sprite',title:tr('Deinen Code versuchen','Try your code'),text:tr('Tippe auf das Schloss, um deinen Code zu prüfen. Ein Versuch kostet 1 Dietrich.','Tap the lock to check your code. One attempt costs 1 lockpick.')},
      {target:'dom:.ll-note-mini',title:tr('Dein Notizblock','Your notebook'),text:tr('Öffne hier deinen Notizblock. Dort kannst du mögliche Ziffern streichen und festhalten.','Open your notebook here. Keep track of possible digits and cross them out.')},
      {target:'dom:[data-note-select="0"]',title:tr('Eine Stelle auswählen','Choose a position'),text:tr('Tippe oberhalb einer Stelle, um ihre Notizen auszuwählen.','Tap above a code position to select its notes.')}
    ];
    if (menu === 'solution') { const list=[{target:'SolutionSlot0',title:tr('Die geöffnete Kiste','The solved chest'),text:tr('Hier siehst du den richtigen Code deiner zuletzt geöffneten Kiste.','This is the correct code of the last chest you opened.')}]; if (current.__lockLootSolutionState?.hints?.length) list.push({target:'SolutionHintButton0',title:tr('Den Lösungsweg ansehen','Read the explanation'),text:tr('Tippe auf einen gekauften Hinweis. Seine Erklärung zeigt dir den Lösungsweg.','Tap a hint you purchased to read how it leads to the solution.')}); return list; }
    if (menu === 'journal') return [
      {target:'JournalOwnStats',title:tr('Deine bisherigen Rätsel','Your progress'),text:tr('Hier stehen deine geöffneten Kisten und die Kekse und Dietriche, die du eingesetzt hast.','See the chests you have opened and the cookies and lockpicks you have used.')},
      {target:'JournalEdit',title:tr('Dein Spielername','Your player name'),text:tr('Hier kannst du dir einen Namen geben oder ihn ändern.','Set or change your player name here.')}
    ];
    if (menu === 'shop') return [
      {target:'ShopTabCookies',title:tr('Deinen Vorrat ansehen','Browse supplies'),text:tr('Wechsle hier zwischen Keksen und Dietrichen.','Switch between cookies and lockpicks here.')},
      {target:'dom:[data-lock-loot-privacy="button"]',title:tr('Informationen zum Spiel','Game information'),text:tr('Hier findest du Datenschutz und Impressum.','Find legal and privacy information here.')}
    ];
    const selected = current.__lockLootPersonalSelection?.selection;
    if (menu === 'selection' && selected) {
      const modes = {PERSONAL: ['Bei „Persönlich“ löst du deine eigene Kiste allein.', 'In Personal mode, you solve your own chest.'],
        TREASURE: ['Bei der Schatzjagd gewinnt, wer die gemeinsame Kiste zuerst richtig öffnet.', 'In a treasure hunt, the first player to solve the shared chest wins.'],
        CREW: ['In einer Crew löst jeder den gemeinsamen Code für sich.', 'In a crew, each player solves the shared code independently.']};
      return [
        {target: ({PERSONAL: 'PersonalModePlate', TREASURE: 'PersonalHuntModePlate', CREW: 'PersonalCrewModePlate'})[selected.modeId], title: tr('Spielmodus wählen', 'Choose your mode'), text: tr(...(modes[selected.modeId] || modes.PERSONAL))},
        {target: 'PersonalLength' + selected.codeLength + 'Plate', title: tr('Die Stellenzahl', 'Code length'), text: tr('Wähle, aus wie vielen Ziffern dein Code besteht: 8, 10 oder 12.', 'Choose how many digits your code has: 8, 10 or 12.')},
        {target: 'PersonalProfile' + selected.profileId + 'Plate', title: tr('Die Schwierigkeit', 'Difficulty'), text: tr('Wähle aus fünf Schwierigkeitsstufen. Je kniffliger die Hinweise, desto größer die Beute.', 'Choose from five difficulty levels. More challenging hints bring greater rewards.')},
        {target: 'PersonalPackage' + selected.packageCount + 'Plate', title: tr('Zwei Hinweise je Paket', 'Two hints per package'), text: tr('Lege fest, wie viele Pakete verfügbar sind: 5 bis 10. Später kaufst du bei Bedarf je 2 Hinweise für 1 Keks.', 'Choose how many hint packages are available: 5 to 10. Buy them as needed later: 2 hints for 1 cookie.')},
        {target: 'PersonalTotalFactor', title: tr('Dein Gesamtfaktor', 'Your total factor'), text: tr('Die vier Einstellungen ergeben diesen Faktor. Ein höherer Faktor bringt mehr Beute.', 'The four settings combine into this multiplier. A higher number means more treasure.')}
      ];
    }
    if (menu === 'calendar') {
      const available = !!current.__lockLootCalendarScene?.backendAvailable;
      return [
        {target: 'CalendarClaimButton', title: tr('Deine tägliche Beute', 'Your daily treasure'), text: available ? tr('Tippe hier, um deine heutige Belohnung abzuholen.', 'Tap here to collect today’s reward.') : tr('In dieser Testfassung gibt es noch keine tägliche Belohnung. Den Shop kannst du trotzdem öffnen.', 'This test build has no daily reward yet. You can still open the shop.')},
        {target: 'CalendarNextButton', title: tr('Dein Fortschritt', 'Your progress'), text: tr('Mit diesen Pfeilen blätterst du zu den weiteren Belohnungen.', 'Use these arrows to browse the other rewards.')},
        {target: 'CalendarShopButton', title: tr('Der Weg zum Shop', 'Finding the shop'), text: tr('Hier öffnest du den Shop. Dort findest du auch Impressum und Datenschutz.', 'Open the shop here. You’ll also find legal and privacy information there.')}
      ];
    }
    return [];
  }
  function otherModal() { return [...document.querySelectorAll('dialog[open],[role="dialog"][aria-modal="true"]')].some(node => !root?.contains(node) && node!==host && !(host?.dataset.lockLootCrewDialog && node===host.querySelector(':scope > section'))); }
  function ready() {
    if (!current || !game.__lockLootI18n || document.hidden || innerHeight <= innerWidth || otherModal()) return false;
    if (host) return host.isConnected && (menu !== 'notebook' || current.__lockLootPersonalTraining?.phase==='ready');
    if (menu === 'selection') { const s = current.__lockLootPersonalSelection; return s?.phase === 'ready' && !s.active && !s.needsFresh && !s.pendingMutation; }
    if (menu === 'menu') return !!current.__lockLootL046Menu && !current.__lockLootL046Menu.languagePanelOpen && (!game.__lockLootPersonalRuntime || game.__lockLootPersonalRuntime.phase === 'ready');
    if (menu === 'training') { const state=current.__lockLootPersonalTraining; return state?.phase==='ready' && !!state.chest && !state.needsFresh && !state.controller && !state.showFeedback; }
    if (menu === 'solution') return !!current.__lockLootSolutionState?.dataAvailable && current.getVariables().get('dialogState').getAsString()==='learning';
    if (menu === 'journal') return current.__lockLootJournalHelpReady===true && !current.__lockLootL061Journal?.dialog;
    if (menu === 'shop') return !!current.__lockLootShopScene;
    return menu === 'calendar' && !!current.__lockLootCalendarScene && !current.__lockLootCalendarScene.pending;
  }
  function layout() {
    const list = steps(), step = list[index], r = step && rect(step.target);
    if (!r) { close(); return; }
    root.lang = en() ? 'en' : 'de';
    title.textContent = step.title; body.textContent = step.text; counter.textContent = (index + 1) + '/' + list.length;
    next.textContent = index === list.length - 1 ? tr('Verstanden', 'Got it') : tr('Weiter', 'Next');
    skip.textContent = tr('Überspringen', 'Skip');
    style(highlight, {left: (r.x - 3) + 'px', top: (r.y - 3) + 'px', width: (r.width + 6) + 'px', height: (r.height + 6) + 'px'});
    bubble.style.width = Math.min(264, innerWidth - 32) + 'px';
    const b = bubble.getBoundingClientRect(), left = Math.max(16, Math.min(innerWidth - b.width - 16, r.x + r.width / 2 - b.width / 2));
    const below = r.y + r.height + 16 + b.height <= innerHeight - 16;
    const top = below ? r.y + r.height + 16 : Math.max(16, r.y - b.height - 16);
    style(bubble, {left: left + 'px', top: top + 'px'});
    const px = Math.max(left + 18, Math.min(left + b.width - 30, r.x + r.width / 2 - 7));
    style(pointer, {left: px + 'px', top: (below ? top - 7 : top + b.height - 7) + 'px', transform: 'rotate(45deg)', border: '2px solid #a47730', borderRight: below ? 'none' : '2px solid #a47730', borderBottom: below ? 'none' : '2px solid #a47730', borderLeft: below ? '2px solid #a47730' : 'none', borderTop: below ? '2px solid #a47730' : 'none'});
    root.dataset.helpStep = String(index); root.dataset.helpTarget = step.target;
  }
  function open() {
    if (!ready() || !steps().length || !rect(steps()[0].target)) return;
    close(); index = 0; prefs.seen(menu);
    root = document.createElement('div'); root.dataset.lockLootHelp = 'overlay';
    style(root, {position: 'fixed', inset: '0', zIndex: '99990', touchAction: 'none'});
    highlight = document.createElement('div'); style(highlight, {position: 'fixed', boxSizing: 'border-box', border: '2px solid #ffdc7b', borderRadius: '9px', boxShadow: '0 0 0 9999px #071a2666,0 0 8px #f4cd76', pointerEvents: 'none'});
    pointer = document.createElement('div'); style(pointer, {position: 'fixed', width: '14px', height: '14px', background: '#efdbaf', boxSizing: 'border-box', pointerEvents: 'none'});
    bubble = document.createElement('section'); bubble.setAttribute('role', 'dialog'); bubble.setAttribute('aria-modal', 'true'); bubble.setAttribute('aria-labelledby', 'lockloot-help-title');
    style(bubble, {position: 'fixed', boxSizing: 'border-box', maxHeight: 'calc(100dvh - 32px)', overflowY: 'auto', padding: '11px 12px 7px', border: '2px solid #a47730', borderRadius: '12px', background: '#efdbaf url("' + art('mainmenu_language_panel_l049.png') + '") center/160% 180% no-repeat', color: '#432c18', boxShadow: '0 5px 16px #07141c88', fontFamily: 'Arial,sans-serif'});
    const heading = document.createElement('div'); style(heading, {display: 'flex', alignItems: 'start', gap: '8px'});
    title = document.createElement('h2'); title.id = 'lockloot-help-title'; title.tabIndex = -1; style(title, {font: 'bold 17px/1.15 Georgia,serif', margin: '0', flex: '1', outline: 'none'});
    counter = document.createElement('span'); style(counter, {fontSize: '12px', lineHeight: '22px', color: '#6f5430'}); heading.append(title, counter);
    body = document.createElement('p'); style(body, {fontSize: '14.5px', lineHeight: '1.3', margin: '7px 0 4px'});
    const controls = document.createElement('div'); style(controls, {display: 'flex', gap: '8px', justifyContent: 'space-between', alignItems: 'center'});
    skip = document.createElement('button'); skip.type = 'button'; skip.dataset.helpSkip = ''; style(skip, {background: 'transparent', border: '0', padding: '4px 0', minHeight: '44px', color: '#6b4c29', textDecoration: 'underline', fontSize: '13px', cursor: 'pointer'});
    next = document.createElement('button'); next.type = 'button'; next.dataset.helpNext = ''; style(next, {background: 'transparent url("' + art('mainmenu_button.png') + '") center/100% 100% no-repeat', border: '0', borderRadius: '7px', minWidth: '100px', textShadow: '0 1px 2px #321704', padding: '8px 13px', minHeight: '44px', color: '#fff3d4', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer'});
    skip.addEventListener('click', () => { prefs.skip(menu); close(); });
    next.addEventListener('click', () => { if (index + 1 < steps().length) { index++; revealTarget(); layout(); title.focus({preventScroll: true}); } else { prefs.complete(menu); close(); } });
    controls.append(skip, next); bubble.append(heading, body, controls); root.append(highlight, pointer, bubble);
    for (const type of ['pointerdown', 'pointerup', 'pointercancel', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend', 'touchcancel', 'wheel']) root.addEventListener(type, event => { event.stopPropagation(); if (event.target === root) event.preventDefault(); }, {passive: false});
    root.addEventListener('keydown', event => { event.stopPropagation(); if (event.key === 'Tab') { event.preventDefault(); const focus = [skip, next], at = focus.indexOf(document.activeElement); focus[(at + (event.shiftKey ? -1 : 1) + focus.length) % focus.length].focus(); } else if (event.key === 'Escape') { event.preventDefault(); prefs.skip(menu); close(); } });
    (host || document.body).append(root); if (entry) entry.hidden = true; revealTarget(); layout(); title.focus({preventScroll: true}); flag(current);
  }
  function ensureEntry() {
    if (entry) return;
    entry = document.createElement('button'); entry.type = 'button'; entry.dataset.lockLootHelpEntry = ''; entry.textContent = '?';
    style(entry, {position: 'fixed', zIndex: '99980', width: '44px', height: '44px', padding: '0', border: '1px solid #ac853c', borderRadius: '50%', background: '#143c40dd', color: '#fff0bd', font: 'bold 23px Georgia,serif', cursor: 'pointer', boxShadow: '0 1px 3px #0006'});
    entry.addEventListener('click', event => { event.preventDefault(); event.stopPropagation(); open(); });
    for (const type of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend']) entry.addEventListener(type, event => event.stopPropagation());
    (host || document.body).append(entry);
  }
  function tick(scene) {
    if (disposed) return;
    const nextContext=context(scene);
    if (current !== scene || menu !== nextContext.menu || host !== nextContext.host) { leave(); current = scene; menu = nextContext.menu; host = nextContext.host; }
    flag(scene);
    if (!menu) return;
    if (!ready()) { close(); if (entry) entry.hidden = true; flag(scene); return; }
    ensureEntry();
    const canvas = game.getRenderer().getCanvas().getBoundingClientRect();
    const selectionCorner = menu==='selection' ? {left:canvas.right-52,top:canvas.top+Math.max(4,canvas.height*68/1280-22)} : null;
    const entryTop = menu==='shop' ? canvas.top+canvas.height*.79 : menu==='solution' ? canvas.top+70 : host ? 12 : menu==='menu' ? canvas.top+canvas.height*.205 : menu==='training' ? canvas.top+canvas.height*.835 : canvas.top+4;
    const notebookBook = menu==='notebook' ? host.querySelector('.ll-note-book')?.getBoundingClientRect() : null;
    const entryLeft = menu==='notebook' ? (notebookBook?.right??innerWidth)-52 : host ? innerWidth-56 : menu==='menu' ? canvas.left+canvas.width/2-22 : Math.min(innerWidth-48,canvas.right-48);
    style(entry, {position:menu==='notebook'?'absolute':'fixed',left:(selectionCorner?.left??entryLeft)+'px',top:(selectionCorner?.top??(menu==='notebook'?(notebookBook?.top??0)+Math.max(16,(notebookBook?.height??innerHeight)*.067-22):entryTop))+'px',width:'44px',height:'44px',opacity:'1'});
    entry.setAttribute('aria-label', tr('Hilfe erneut öffnen', 'Open help again')); entry.hidden = !!root;
    if (!root && prefs.mayAuto(menu) && now() >= releaseUntil) open();
    if (root) layout(); flag(scene);
  }
  const unload = scene => { if (scene === current) leave(); };
  const hidden = () => { if (document.hidden) close(); };
  const pagehide = () => { close(); if (entry) entry.hidden = true; };
  gdjs.registerRuntimeSceneUnloadingCallback(unload); document.addEventListener('visibilitychange', hidden); window.addEventListener('pagehide', pagehide);
  return Object.freeze({tick, blocksInput, hostsModal:(scene,id)=>current===scene&&menu===id&&!!host?.isConnected, open, close, state: () => ({menu, step: index, open: !!root, status: menu ? prefs.status(menu) : null}),
    dispose() { if (disposed) return; leave(); disposed = true; document.removeEventListener('visibilitychange', hidden); window.removeEventListener('pagehide', pagehide); const i = gdjs.callbacksRuntimeSceneUnloading.indexOf(unload); if (i >= 0) gdjs.callbacksRuntimeSceneUnloading.splice(i, 1); }});
};
  game.__lockLootHelp = createFirstVisitHelp({game, gdjs});
}
game.__lockLootHelp.tick(runtimeScene);
};
gdjs.ShopSzeneCode.userFunc0x10da698 = function GDJSInlineCode(runtimeScene) {
"use strict";
// L&L-051/L&L-059: Zentrale, fail-closed Backendumgebung und letzte Lösung.
const backendGame = runtimeScene.getGame();
// D205C1: choose the isolated personal path before any historical runtime.
if (!globalThis.__lockLootD2PersonalExport) Object.defineProperty(globalThis,'__lockLootD2PersonalExport',{value:Object.freeze({bridgeVersion:3,startupVersion:1,sourceOrigin:'https://zaarol-cloud.github.io',deliveryProfile:'GRAPHICS_TEST_20261205'}),writable:false,configurable:false});
if (globalThis.__lockLootD2PersonalExport?.bridgeVersion === 3) {
  const localAllowed = typeof location !== 'undefined' && globalThis.__lockLootGraphicsStorageReady === true && location.origin === 'https://zaarol-cloud.github.io' && ['/ll-mobile-preview-876f34b3/grafiktest-20261205/','/ll-mobile-preview-876f34b3/grafiktest-20261205/index.html'].includes(location.pathname);
  if (!backendGame.__lockLootPersonalRuntime) {
    const personal = {bridgeVersion:3,phase:localAllowed?'loading':'error',bridge:null,retryRequested:true,moduleAttempt:0};
    backendGame.__lockLootPersonalRuntime = personal;
    const blocked = () => { throw Object.assign(new Error('Historical writer disabled in personal mode.'), {code:'PERSONAL_LEGACY_BLOCKED'}); };
    backendGame.__lockLootBackendRuntime = Object.freeze({environment:'personal',enabled:false,isLocal:false,sessionStorageKey:'',endpoints:Object.freeze({}),getUid:()=>'',readSession:()=>null,saveSession:blocked,authenticate:blocked,refresh:blocked,prepare:blocked,callCallable:blocked});
  }
  const personal = backendGame.__lockLootPersonalRuntime;
  if(localAllowed&&personal.retryRequested&&!personal.bridge){personal.retryRequested=false;personal.phase='loading';const entry=new URL('./personal-chest-gdevelop-bridge.mjs',location.href);entry.searchParams.set('startupAttempt',String(++personal.moduleAttempt));void import(entry.href).then(async module=>{personal.bridge=module.createGDevelopBridge();await personal.bridge.ready;personal.phase='ready';}).catch(()=>{personal.phase='error';});}
  if (personal.bridge) {personal.bridge.observeScene(runtimeScene);const state=personal.bridge.startupState();personal.phase=state.phase==='READY'?'ready':['ERROR','CLOSED'].includes(state.phase)?'error':'loading';}
  if (runtimeScene.getName()==='TrainingScene') {runtimeScene.getVariables().get('backendModeActive').setBoolean(true);if(personal.phase!=='ready')runtimeScene.getVariables().get('backendAction').setString('');}
  for (const badge of runtimeScene.getObjects('StagingBadge')) badge.hide(true);
  return;
}
if (!backendGame.__lockLootBackendRuntime) {
  const backendVariables = backendGame.getVariables();
  const environment = backendVariables.get("backendEnvironment").getAsString();
  let catalog = null;
  try { catalog = JSON.parse(backendVariables.get("backendConfigJson").getAsString()); } catch (error) {}
  const makeError = (message, status, details = {}) => Object.assign(new Error(message), { status, details, reason: typeof details.reason === "string" ? details.reason : "" });
  const allowedEnvironments = new Set(["local", "staging", "production"]);
  if (!catalog || catalog.schemaVersion !== 1 || !allowedEnvironments.has(environment)) {
    backendGame.__lockLootBackendRuntime = Object.freeze({
      environment: "blocked", enabled: false, sessionStorageKey: "", endpoints: Object.freeze({}),
      getUid: () => "", readSession: () => null, saveSession: () => {},
      authenticate: async () => { throw makeError("Backendkonfiguration fehlt.", "ENVIRONMENT_BLOCKED"); },
      refresh: async () => { throw makeError("Backendkonfiguration fehlt.", "ENVIRONMENT_BLOCKED"); },
      prepare: async () => { throw makeError("Backendkonfiguration fehlt.", "ENVIRONMENT_BLOCKED"); },
      callCallable: async () => { throw makeError("Backendkonfiguration fehlt.", "ENVIRONMENT_BLOCKED"); }
    });
  } else {
    const config = catalog[environment];
    const enabled = environment !== "production" && config && config.enabled === true;
    const isLocal = environment === "local";
    const endpointNames = ["bootstrap", "buyHintPackage", "attemptChest", "claim"];
    const endpoints = enabled ? Object.freeze(isLocal ? {...config.endpoints} : {...config.functionNames}) : Object.freeze({});
    const sessionStorageKey = enabled && typeof config.sessionStorageKey === "string" ? config.sessionStorageKey : "";
    let sdkPromise = null;
    let currentUid = "";
    const assertLocalEndpoint = endpoint => {
      const parsed = new URL(endpoint);
      if (parsed.protocol !== "http:" || parsed.hostname !== "127.0.0.1" || !["9099", "5001"].includes(parsed.port)) throw makeError("Lokale Backendgrenze verletzt.", "LOCAL_BOUNDARY");
    };
    const readSession = () => {
      if (!enabled || !isLocal) return null;
      try {
        const raw = globalThis.localStorage ? globalThis.localStorage.getItem(sessionStorageKey) : "";
        const value = raw ? JSON.parse(raw) : null;
        return value && typeof value.idToken === "string" && typeof value.uid === "string" ? value : null;
      } catch (error) { return null; }
    };
    const saveSession = session => {
      if (!enabled || !isLocal) return;
      try { if (globalThis.localStorage) globalThis.localStorage.setItem(sessionStorageKey, JSON.stringify(session)); } catch (error) {}
    };
    const requestJson = async (endpoint, body, idToken = "", formEncoded = false) => {
      assertLocalEndpoint(endpoint);
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const headers = {"Content-Type": formEncoded ? "application/x-www-form-urlencoded" : "application/json"};
        if (idToken) headers.Authorization = "Bearer " + idToken;
        const response = await fetch(endpoint, {method: "POST", headers, body: formEncoded ? body : JSON.stringify(body), signal: controller.signal});
        const responseText = await response.text();
        let payload = null;
        try { payload = responseText ? JSON.parse(responseText) : null; } catch (error) { throw makeError("Ungueltige Backendantwort.", "INVALID_RESPONSE"); }
        if (!response.ok || payload && payload.error) {
          const status = payload && payload.error && typeof payload.error.status === "string" ? payload.error.status : "HTTP_" + response.status;
          const details = payload && payload.error && payload.error.details && typeof payload.error.details === "object" ? payload.error.details : {};
          throw makeError("Backendanfrage abgelehnt.", status, details);
        }
        return payload;
      } finally { clearTimeout(timeout); }
    };
    const validateStagingConfig = () => {
      if (!enabled || environment !== "staging" || config.projectId !== "lock-loot-staging" || config.region !== "europe-west1" || config.allowedOrigin !== "https://zaarol-cloud.github.io") throw makeError("Staginggrenze verletzt.", "STAGING_BOUNDARY");
      const web = config.firebaseWebConfig;
      const values = [web && web.apiKey, web && web.authDomain, web && web.projectId, web && web.appId, config.appCheckSiteKey];
      if (values.some(value => typeof value !== "string" || !value || value.startsWith("__LOCK_LOOT_")) || web.projectId !== "lock-loot-staging") throw makeError("Stagingkonfiguration ist noch nicht gesetzt.", "STAGING_CONFIG_MISSING");
      for (const name of endpointNames) if (typeof endpoints[name] !== "string" || !endpoints[name]) throw makeError("Staging-Callable fehlt.", "STAGING_CONFIG_MISSING");
    };
    const normalizeSdkError = error => {
      const rawCode = error && typeof error.code === "string" ? error.code.split("/").pop() : "";
      if (["network-request-failed", "unavailable", "deadline-exceeded"].includes(rawCode)) return Object.assign(new TypeError("Backend nicht erreichbar."), {status: "BACKEND_UNREACHABLE"});
      const status = rawCode ? rawCode.replace(/-/g, "_").toUpperCase() : "BACKEND_REJECTED";
      const details = error && error.details && typeof error.details === "object" ? error.details : {};
      return makeError("Backendanfrage abgelehnt.", status, details);
    };
    const ensureStagingSdk = async () => {
      validateStagingConfig();
      if (!sdkPromise) sdkPromise = (async () => {
        const version = catalog.sdkVersion;
        if (version !== "12.17.1") throw makeError("Firebase-SDK-Version nicht freigegeben.", "SDK_VERSION_BLOCKED");
        const base = "https://www.gstatic.com/firebasejs/" + version + "/";
        const [appModule, authModule, functionsModule, appCheckModule] = await Promise.all([
          import(base + "firebase-app.js"), import(base + "firebase-auth.js"),
          import(base + "firebase-functions.js"), import(base + "firebase-app-check.js")
        ]);
        const existing = appModule.getApps().find(app => app.name === "lock-loot-staging-client");
        const app = existing || appModule.initializeApp(config.firebaseWebConfig, "lock-loot-staging-client");
        const auth = authModule.getAuth(app);
        await authModule.setPersistence(auth, authModule.browserLocalPersistence);
        const appCheck = appCheckModule.initializeAppCheck(app, {
          provider: new appCheckModule.ReCaptchaEnterpriseProvider(config.appCheckSiteKey),
          isTokenAutoRefreshEnabled: true
        });
        const functions = functionsModule.getFunctions(app, config.region);
        return {authModule, functionsModule, auth, appCheck, functions};
      })();
      return sdkPromise;
    };
    const authenticate = async forceRefresh => {
      if (!enabled) throw makeError("Backendumgebung ist deaktiviert.", "ENVIRONMENT_BLOCKED");
      if (isLocal) {
        if (forceRefresh) {
          const session = readSession();
          if (!session || !session.refreshToken) throw makeError("Lokales Refresh-Token fehlt.", "AUTH_FAILED");
          const body = "grant_type=refresh_token&refresh_token=" + encodeURIComponent(session.refreshToken);
          const payload = await requestJson(config.endpoints.refresh, body, "", true);
          if (!payload || typeof payload.id_token !== "string" || typeof payload.user_id !== "string" || typeof payload.refresh_token !== "string") throw makeError("Lokale Token-Erneuerung ungueltig.", "AUTH_FAILED");
          const refreshed = {idToken: payload.id_token, uid: payload.user_id, refreshToken: payload.refresh_token};
          currentUid = refreshed.uid; saveSession(refreshed); return refreshed;
        }
        const existing = readSession();
        if (existing) { currentUid = existing.uid; return existing; }
        const payload = await requestJson(config.endpoints.auth, {returnSecureToken: true});
        if (!payload || typeof payload.idToken !== "string" || typeof payload.localId !== "string" || typeof payload.refreshToken !== "string") throw makeError("Anonyme Emulatorauthentifizierung ungueltig.", "AUTH_FAILED");
        const created = {idToken: payload.idToken, uid: payload.localId, refreshToken: payload.refreshToken};
        currentUid = created.uid; saveSession(created); return created;
      }
      try {
        const sdk = await ensureStagingSdk();
        if (typeof sdk.auth.authStateReady === "function") await sdk.auth.authStateReady();
        const user = sdk.auth.currentUser || (await sdk.authModule.signInAnonymously(sdk.auth)).user;
        if (forceRefresh) await user.getIdToken(true);
        currentUid = user.uid;
        return {idToken: "sdk-managed", uid: user.uid, refreshToken: "sdk-managed"};
      } catch (error) { throw normalizeSdkError(error); }
    };
    const callCallable = async (endpoint, data, idToken = "") => {
      if (!enabled) throw makeError("Backendumgebung ist deaktiviert.", "ENVIRONMENT_BLOCKED");
      if (isLocal) {
        const payload = await requestJson(endpoint, {data}, idToken);
        const result = payload && payload.result !== undefined ? payload.result : payload && payload.data;
        if (result === undefined) throw makeError("Callable-Ergebnis fehlt.", "INVALID_RESPONSE");
        return result;
      }
      try {
        const sdk = await ensureStagingSdk();
        if (!sdk.auth.currentUser) await authenticate(false);
        const normalized = {...data, integration: "L&L-051"};
        const callable = sdk.functionsModule.httpsCallable(sdk.functions, endpoint);
        const response = await callable(normalized);
        return response.data;
      } catch (error) { throw normalizeSdkError(error); }
    };
    const runtime = Object.freeze({
      environment, enabled, isLocal, config: Object.freeze({...config}), endpoints,
      sessionStorageKey, readSession, saveSession, getUid: () => currentUid,
      authenticate, refresh: async () => authenticate(true), callCallable,
      prepare: async integration => isLocal ? callCallable(config.endpoints.prepare, {integration}, (readSession() || {}).idToken || "") : null
    });
    backendGame.__lockLootBackendRuntime = runtime;
  }
}
// L&L-059: Einziger clientseitiger Zugang zu einer serverautoritativen letzten Lösung.
// Der Zustand ist UID-/Rotations-gebunden, tief eingefroren und wird vor jeder Mutation vollständig geprüft.
if (!backendGame.__lockLootLastSolution) {
  const globals = backendGame.getVariables();
  const idPattern = /^[A-Za-z0-9_-]{1,128}$/;
  const codePattern = /^\d+$/;
  const exactKeys = (value, keys) => value && typeof value === "object" && !Array.isArray(value) && JSON.stringify(Object.keys(value).sort()) === JSON.stringify([...keys].sort());
  const contractError = message => Object.assign(new Error(message), {status: "INVALID_RESPONSE"});
  const requireCodeLength = (version, length) => {
    if ([1, 2].includes(version) && length === undefined) return 11;
    if ([3, 4].includes(version) && [8, 10, 12].includes(length)) return length;
    throw contractError("Lösungslänge oder Generatorversion ist ungültig.");
  };
  const requireId = (value, field) => {
    if (typeof value !== "string" || !idPattern.test(value)) throw contractError(field + " ist ungültig.");
    return value;
  };
  const requirePositiveInteger = (value, field) => {
    if (!Number.isSafeInteger(value) || value < 1) throw contractError(field + " ist ungültig.");
    return value;
  };
  const requireNonNegativeInteger = (value, field) => {
    if (!Number.isSafeInteger(value) || value < 0) throw contractError(field + " ist ungültig.");
    return value;
  };
  const clone = value => JSON.parse(JSON.stringify(value));
  const deepFreeze = value => {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    for (const child of Object.values(value)) deepFreeze(child);
    return Object.freeze(value);
  };
  const forbiddenFields = new Set([
    "solution" + "Code", "assignmentSalt", "assignmentSeedHash", "assignedHints",
    "generatorSeedOverride", "t504Fairness", "signature", "truthValue",
    "mathematicalRule", "internalPositions", "details", "specialRule",
    "independentValidation", "codewideDerivations", "intentionallyFalse",
    "fairnessValidated"
  ]);
  const containsForbiddenField = value => {
    if (!value || typeof value !== "object") return false;
    return Object.entries(value).some(([key, child]) => forbiddenFields.has(key) || containsForbiddenField(child));
  };
  const requireShortString = (value, field, maximum = 512) => {
    if (typeof value !== "string" || !value.trim() || value.length > maximum) throw contractError(field + " ist ungültig.");
    return value;
  };
  const requireJsonScalarTree = (value, depth = 0, allowHalf = false) => {
    if (depth > 4) throw contractError("Erklärmetadaten sind zu tief verschachtelt.");
    if (value === null || typeof value === "boolean") return;
    if (typeof value === "string") { if (value.length > 256) throw contractError("Erklärtext ist zu lang."); return; }
    if (typeof value === "number") { if (!(Number.isSafeInteger(value) || allowHalf && Number.isSafeInteger(value * 2)) || Math.abs(value) > 1000000) throw contractError("Erklärzahl ist ungültig."); return; }
    if (Array.isArray(value)) {
      if (value.length > 16) throw contractError("Erklärliste ist zu lang.");
      for (const child of value) requireJsonScalarTree(child, depth + 1, allowHalf);
      return;
    }
    if (value && typeof value === "object") {
      const keys = Object.keys(value);
      if (keys.length > 12) throw contractError("Zu viele Erklärfelder.");
      for (const child of Object.values(value)) requireJsonScalarTree(child, depth + 1, allowHalf);
      return;
    }
    throw contractError("Erklärmetadaten sind ungültig.");
  };
  const validateHint = (hint, index, codeLength, version) => {
    const keys = ["index", "id", "tier", "text", "textByLanguage", "visiblePositions", "positionRoles", "lengthClass", "packageNumber", "packagePosition", "explanationType", "explanationData"];
    if (!exactKeys(hint, keys) || containsForbiddenField(hint)) throw contractError("Hinweisvertrag enthält unerwartete Felder.");
    if (hint.index !== index + 1 || hint.packageNumber !== Math.floor(index / 2) + 1 || hint.packagePosition !== index % 2 + 1) throw contractError("Hinweisreihenfolge ist ungültig.");
    requireId(hint.id, "hint.id");
    if (!Number.isSafeInteger(hint.tier) || hint.tier < 1 || hint.tier > 5) throw contractError("hint.tier ist ungültig.");
    requireShortString(hint.text, "hint.text");
    if (!exactKeys(hint.textByLanguage, ["de", "en"]) || hint.textByLanguage.de !== hint.text) throw contractError("Hintlokalisierung ist ungültig.");
    requireShortString(hint.textByLanguage.de, "hint.textByLanguage.de");
    requireShortString(hint.textByLanguage.en, "hint.textByLanguage.en");
    if (!Array.isArray(hint.visiblePositions) || hint.visiblePositions.length > codeLength || hint.visiblePositions.some(position => !Number.isSafeInteger(position) || position < 1 || position > codeLength)) throw contractError("Hintpositionen sind ungültig.");
    if (!Array.isArray(hint.positionRoles) || hint.positionRoles.length !== hint.visiblePositions.length || hint.positionRoles.some(role => typeof role !== "string" || !role.trim() || role.length > 128)) throw contractError("Hintrollen sind ungültig.");
    if (!["kurz", "mittel", "lang"].includes(hint.lengthClass)) throw contractError("Hintlängenklasse ist ungültig.");
    requireShortString(hint.explanationType, "hint.explanationType", 64);
    const explanationKeys = ["hintId", "visiblePositions", "positionRoles", "propertyKey", "derivationKeys", "variant", "result", "operation", "divisor", "comparison", ...([3, 4].includes(version) ? ["median"] : [])];
    if (!hint.explanationData || typeof hint.explanationData !== "object" || Array.isArray(hint.explanationData) || Object.keys(hint.explanationData).some(key => !explanationKeys.includes(key))) throw contractError("Erklärvertrag enthält unerwartete Felder.");
    if (hint.explanationData.hintId !== hint.id || JSON.stringify(hint.explanationData.visiblePositions) !== JSON.stringify(hint.visiblePositions) || JSON.stringify(hint.explanationData.positionRoles) !== JSON.stringify(hint.positionRoles)) throw contractError("Erklärvertrag passt nicht zum Hinweis.");
    requireJsonScalarTree(hint.explanationData, 0, [3, 4].includes(version));
    return {
      index: hint.index, id: hint.id, tier: hint.tier, text: hint.text,
      textByLanguage: {de: hint.textByLanguage.de, en: hint.textByLanguage.en},
      visiblePositions: [...hint.visiblePositions], positionRoles: [...hint.positionRoles],
      lengthClass: hint.lengthClass, packageNumber: hint.packageNumber,
      packagePosition: hint.packagePosition, explanationType: hint.explanationType,
      explanationData: clone(hint.explanationData)
    };
  };
  const normalizeContract = (value, context) => {
    if (!context || typeof context !== "object") throw contractError("Lösungskontext fehlt.");
    const generation = requirePositiveInteger(context.generation, "generation");
    const uid = requireId(context.uid, "uid");
    const activeChestId = requireId(context.activeChestId, "activeChestId");
    const rotation = requireNonNegativeInteger(context.rotation, "rotation");
    const activeContentVersion = requirePositiveInteger(context.activeContentVersion, "activeContentVersion");
    const contractKeys = ["schemaVersion", "rotation", "activeChestId", "available", "reason", "previousChestId", "snapshot"];
    if (!exactKeys(value, contractKeys) || value.schemaVersion !== 1 || value.rotation !== rotation || value.activeChestId !== activeChestId || typeof value.available !== "boolean") throw contractError("Letzte-Lösung-Vertrag ist ungültig.");
    const previousChestId = value.previousChestId === "" ? "" : requireId(value.previousChestId, "previousChestId");
    if (previousChestId === activeChestId) throw contractError("Aktive Kiste darf nie letzte Lösung sein.");
    if (!value.available) {
      if (!["NO_HISTORY", "NO_HINT_PURCHASE", "INVALID_SNAPSHOT"].includes(value.reason) || value.snapshot !== null) throw contractError("Deaktivierter Lösungsvertrag ist ungültig.");
      if (value.reason === "NO_HISTORY" && previousChestId !== "") throw contractError("NO_HISTORY enthält eine Kiste.");
      if (value.reason === "NO_HINT_PURCHASE" && previousChestId === "") throw contractError("NO_HINT_PURCHASE enthält keine Kiste.");
      const contract = {schemaVersion: 1, rotation, activeChestId, available: false, reason: value.reason, previousChestId, snapshot: null};
      return deepFreeze({uid, generation, rotation, activeChestId, activeContentVersion, contract, digest: JSON.stringify({activeContentVersion, contract})});
    }
    if (value.reason !== "ELIGIBLE" || !previousChestId) throw contractError("Berechtigter Lösungsvertrag ist ungültig.");
    const snapshot = value.snapshot;
    const version = snapshot?.hintGeneratorVersion;
    const codeLength = requireCodeLength(version, snapshot?.codeLength);
    const snapshotKeys = ["schemaVersion", "chestId", "closedCode", "purchasedPackageCount", "revealedHintCount", "revealedHints", "contentVersion", "hintGeneratorVersion", "playerChestRevision", "rotation", ...([3, 4].includes(version) ? ["codeLength"] : []), ...(version === 4 ? ["packageCount"] : [])];
    if (!exactKeys(snapshot, snapshotKeys) || snapshot.schemaVersion !== 1 || snapshot.chestId !== previousChestId || snapshot.rotation !== rotation || typeof snapshot.closedCode !== "string" || !codePattern.test(snapshot.closedCode) || snapshot.closedCode.length !== codeLength) throw contractError("Lösungssnapshot ist ungültig.");
    const packageLimit = version === 4 ? snapshot.packageCount : 5;
    if (version === 4 && (!Number.isSafeInteger(packageLimit) || packageLimit < 5 || packageLimit > 10)) throw contractError("Archivierte Paketkonfiguration ist ungültig.");
    if (!Number.isSafeInteger(snapshot.purchasedPackageCount) || snapshot.purchasedPackageCount < 1 || snapshot.purchasedPackageCount > packageLimit || snapshot.revealedHintCount !== snapshot.purchasedPackageCount * 2 || !Array.isArray(snapshot.revealedHints) || snapshot.revealedHints.length !== snapshot.revealedHintCount) throw contractError("Gekaufte Hinweise stimmen nicht mit dem Snapshot überein.");
    const contentVersion = requirePositiveInteger(snapshot.contentVersion, "snapshot.contentVersion");
    if (contentVersion + 1 !== activeContentVersion) throw contractError("Lösungssnapshot gehört nicht zur vorherigen Kiste.");
    const normalizedSnapshot = {
      schemaVersion: 1, chestId: previousChestId, closedCode: snapshot.closedCode,
      purchasedPackageCount: snapshot.purchasedPackageCount,
      revealedHintCount: snapshot.revealedHintCount,
      revealedHints: snapshot.revealedHints.map((hint, index) => validateHint(hint, index, codeLength, version)),
      contentVersion,
      hintGeneratorVersion: version,
      ...([3, 4].includes(version) ? {codeLength} : {}),
      ...(version === 4 ? {packageCount: snapshot.packageCount} : {}),
      playerChestRevision: requireNonNegativeInteger(snapshot.playerChestRevision, "snapshot.playerChestRevision"),
      rotation
    };
    if (containsForbiddenField(normalizedSnapshot)) throw contractError("Interne Felder im Lösungssnapshot.");
    const contract = {schemaVersion: 1, rotation, activeChestId, available: true, reason: "ELIGIBLE", previousChestId, snapshot: normalizedSnapshot};
    return deepFreeze({uid, generation, rotation, activeChestId, activeContentVersion, contract, digest: JSON.stringify({activeContentVersion, contract})});
  };
  const clearGlobals = () => {
    globals.get("previousSolutionAvailable").setBoolean(false);
    globals.get("previousSolutionCode").fromJSObject([]);
    globals.get("previousSolutionHints").fromJSObject([]);
    globals.get("previousSolutionMetadata").fromJSObject([]);
    globals.get("previousSolutionHintCount").setNumber(0);
    globals.get("previousSolutionSourceMode").setString("");
  };
  const applyGlobals = snapshot => {
    clearGlobals();
    const metadata = clone(snapshot.revealedHints);
    globals.get("previousSolutionCode").fromJSObject(snapshot.closedCode.split("").map(Number));
    globals.get("previousSolutionHints").fromJSObject(metadata.map(hint => hint.textByLanguage.de));
    globals.get("previousSolutionMetadata").fromJSObject(metadata);
    globals.get("previousSolutionHintCount").setNumber(metadata.length);
    globals.get("previousSolutionSourceMode").setString("Server-L059");
    globals.get("previousSolutionAvailable").setBoolean(true);
  };
  const state = {uid: "", generation: 0, highestRotation: -1, highestContentVersion: -1, digest: "", activeChestId: "", available: false, reason: "UNINITIALIZED", snapshot: null};
  const markUnavailable = reason => {
    state.available = false;
    state.reason = typeof reason === "string" && reason ? reason : "UNAVAILABLE";
    state.snapshot = null;
    clearGlobals();
  };
  const begin = uid => {
    const validatedUid = requireId(uid, "uid");
    state.generation += 1;
    if (state.uid !== validatedUid) {
      state.uid = validatedUid;
      state.highestRotation = -1;
      state.highestContentVersion = -1;
      state.digest = "";
      state.activeChestId = "";
    }
    markUnavailable("LOADING");
    return Object.freeze({uid: state.uid, generation: state.generation});
  };
  const invalidate = reason => {
    state.generation += 1;
    markUnavailable(reason || "LOADING");
  };
  const isCurrent = token => !!(token && token.uid === state.uid && token.generation === state.generation);
  const commit = candidate => {
    if (!candidate || typeof candidate !== "object" || !Object.isFrozen(candidate)) throw contractError("Ungeprüfter Lösungskandidat.");
    if (state.uid !== candidate.uid || state.generation !== candidate.generation) return false;
    if (candidate.rotation < state.highestRotation || candidate.activeContentVersion < state.highestContentVersion) {
      markUnavailable("STALE_RESPONSE");
      return false;
    }
    if (state.highestRotation >= 0 && ((candidate.rotation > state.highestRotation && candidate.activeContentVersion <= state.highestContentVersion) || (candidate.rotation === state.highestRotation && candidate.activeContentVersion !== state.highestContentVersion))) {
      markUnavailable("INVALID_SNAPSHOT");
      return false;
    }
    if (candidate.rotation === state.highestRotation && state.digest && candidate.digest !== state.digest) {
      markUnavailable("INVALID_SNAPSHOT");
      return false;
    }
    state.highestRotation = candidate.rotation;
    state.highestContentVersion = candidate.activeContentVersion;
    state.digest = candidate.digest;
    state.activeChestId = candidate.activeChestId;
    state.available = candidate.contract.available;
    state.reason = candidate.contract.reason;
    state.snapshot = candidate.contract.available ? candidate.contract.snapshot : null;
    if (state.snapshot) applyGlobals(state.snapshot); else clearGlobals();
    return true;
  };
  const currentSnapshot = () => state.available && state.snapshot ? state.snapshot : null;
  const openSnapshot = () => {
    const snapshot = currentSnapshot();
    if (!snapshot) return false;
    applyGlobals(snapshot);
    return true;
  };
  backendGame.__lockLootLastSolution = Object.freeze({
    validate: normalizeContract, validateRevealedHint: validateHint, commit, begin, invalidate, isCurrent, markUnavailable, currentSnapshot, openSnapshot,
    getState: () => Object.freeze({uid: state.uid, generation: state.generation, highestRotation: state.highestRotation, highestContentVersion: state.highestContentVersion, activeChestId: state.activeChestId, available: state.available, reason: state.reason, snapshot: state.snapshot})
  });
}
const backendRuntime = backendGame.__lockLootBackendRuntime;
for (const badge of runtimeScene.getObjects("StagingBadge")) {
  const badgeI18n = backendGame.__lockLootI18n;
  badge.setString(badgeI18n ? badgeI18n.t("common.staging") : "STAGING");
  badge.hide(!backendRuntime || backendRuntime.environment !== "staging");
}
// Unmarked environments retain their existing independent runtime.
};
gdjs.ShopSzeneCode.userFunc0xf8a140 = function GDJSInlineCode(runtimeScene) {
"use strict";
// L&L-052: Eine zentrale, lokale und szenenübergreifende Musiksteuerung für alle aktiven Spielerszenen.
const musicGame = runtimeScene.getGame();
const musicControllerKey = '__lockLootMusicController';
if (!musicGame[musicControllerKey]) {
  const musicChannel = 20;
  const musicStorageKey = 'lockloot.music.enabled.v1';
  const forcedMainTrack = { name: 'music_main_always', style: 'Neutral', category: 'main' };
  const mainTracks = [
    forcedMainTrack,
    { name: 'music_main_accordion_1', style: 'Akkordeon', category: 'main' },
    { name: 'music_main_accordion_2', style: 'Akkordeon', category: 'main' },
    { name: 'music_main_marimba_1', style: 'Marimba', category: 'main' },
    { name: 'music_main_marimba_2', style: 'Marimba', category: 'main' }
  ];
  const puzzleTracks = [
    { name: 'music_puzzle_accordion_1', style: 'Akkordeon', category: 'puzzle' },
    { name: 'music_puzzle_accordion_2', style: 'Akkordeon', category: 'puzzle' },
    { name: 'music_puzzle_accordion_3', style: 'Akkordeon', category: 'puzzle' },
    { name: 'music_puzzle_accordion_4', style: 'Akkordeon', category: 'puzzle' },
    { name: 'music_puzzle_acoustic_1', style: 'Akustik', category: 'puzzle' },
    { name: 'music_puzzle_acoustic_2', style: 'Akustik', category: 'puzzle' },
    { name: 'music_puzzle_acoustic_3', style: 'Akustik', category: 'puzzle' },
    { name: 'music_puzzle_acoustic_4', style: 'Akustik', category: 'puzzle' },
    { name: 'music_puzzle_marimba_1', style: 'Marimba', category: 'puzzle' },
    { name: 'music_puzzle_marimba_2', style: 'Marimba', category: 'puzzle' },
    { name: 'music_puzzle_marimba_3', style: 'Marimba', category: 'puzzle' },
    { name: 'music_puzzle_marimba_4', style: 'Marimba', category: 'puzzle' },
    { name: 'music_puzzle_marimba_5', style: 'Marimba', category: 'puzzle' },
    { name: 'music_puzzle_marimba_6', style: 'Marimba', category: 'puzzle' }
  ];
  let storedMusicEnabled = '';
  try { storedMusicEnabled = globalThis.localStorage ? String(globalThis.localStorage.getItem(musicStorageKey) || '') : ''; } catch (error) {}
  const state = {
    storageKey: musicStorageKey,
    musicEnabled: storedMusicEnabled !== 'false',
    sessionStarted: false,
    currentTrack: null,
    currentCategory: '',
    recentTracks: [],
    lastStyle: '',
    puzzleTracksRemaining: 2,
    wasPlaying: false,
    lastStartAttempt: 0,
    activeScene: null,
    solutionState: null,
    victoryState: null,
    victoryActive: false,
    error: ''
  };
  const persistEnabled = () => {
    try { if (globalThis.localStorage) globalThis.localStorage.setItem(musicStorageKey, state.musicEnabled ? 'true' : 'false'); } catch (error) {}
  };
  const chooseTrack = pool => {
    const eligible = pool.filter(track => track.style !== state.lastStyle && !state.recentTracks.includes(track.name));
    if (eligible.length === 0) { state.error = 'Keine Musik erfüllt Stil- und Wiederholungsschutz.'; return null; }
    return eligible[Math.floor(Math.random() * eligible.length)];
  };
  const rememberTrack = track => {
    state.recentTracks.unshift(track.name);
    state.recentTracks = state.recentTracks.slice(0, 5);
    state.lastStyle = track.style;
  };
  const startTrack = (scene, track, remember) => {
    if (!state.musicEnabled || !track) return false;
    if (remember) rememberTrack(track);
    state.currentTrack = track;
    state.currentCategory = track.category;
    state.wasPlaying = false;
    state.lastStartAttempt = Date.now();
    gdjs.evtTools.sound.setMusicOnChannelVolume(scene, musicChannel, 70);
    gdjs.evtTools.sound.playMusicOnChannel(scene, track.name, musicChannel, false, 70, 1);
    return true;
  };
  const startNextTrack = scene => {
    let nextTrack = null;
    if (state.puzzleTracksRemaining > 0) {
      nextTrack = chooseTrack(puzzleTracks);
      if (nextTrack) state.puzzleTracksRemaining -= 1;
    } else {
      nextTrack = chooseTrack(mainTracks);
      if (nextTrack) state.puzzleTracksRemaining = 2;
    }
    return startTrack(scene, nextTrack, true);
  };
  const startMainTrack = scene => {
    state.error = '';
    const nextTrack = chooseTrack(mainTracks);
    if (nextTrack) state.puzzleTracksRemaining = 2;
    return startTrack(scene, nextTrack, true);
  };
  const startApplication = scene => {
    state.error = '';
    state.puzzleTracksRemaining = 2;
    return startTrack(scene, forcedMainTrack, true);
  };
  const stopCurrentTrack = scene => {
    gdjs.evtTools.sound.stopMusicOnChannel(scene, musicChannel);
    state.currentTrack = null;
    state.currentCategory = '';
    state.wasPlaying = false;
    state.lastStartAttempt = 0;
  };
  const enterMainMenu = scene => {
    if (!state.musicEnabled) return;
    const currentTrack = state.currentTrack;
    const mainTrackIsPlaying = currentTrack && currentTrack.category === 'main' && gdjs.evtTools.sound.isMusicOnChannelPlaying(scene, musicChannel);
    if (mainTrackIsPlaying) return;
    stopCurrentTrack(scene);
    startMainTrack(scene);
  };
  const enterSolution = scene => {
    stopCurrentTrack(scene);
    state.currentCategory = 'solution';
    state.solutionState = { scene, started: false, completed: false, lastStartAttempt: Date.now() };
    if (!state.musicEnabled) return;
    gdjs.evtTools.sound.setMusicOnChannelVolume(scene, musicChannel, 75);
    gdjs.evtTools.sound.playMusicOnChannel(scene, 'music_solution_once', musicChannel, false, 75, 1);
  };
  const updateSolution = scene => {
    if (!state.musicEnabled || !state.solutionState || state.solutionState.scene !== scene) return;
    const solutionPlaying = gdjs.evtTools.sound.isMusicOnChannelPlaying(scene, musicChannel);
    if (solutionPlaying) {
      state.solutionState.started = true;
    } else if (state.solutionState.started) {
      state.solutionState.completed = true;
    } else if (!state.solutionState.completed && Date.now() - state.solutionState.lastStartAttempt >= 1500) {
      state.solutionState.lastStartAttempt = Date.now();
      gdjs.evtTools.sound.playMusicOnChannel(scene, 'music_solution_once', musicChannel, false, 75, 1);
    }
  };
  const startVictory = scene => {
    if (state.victoryActive && state.victoryState?.scene === scene) return false;
    stopCurrentTrack(scene);
    state.victoryActive = true;
    state.victoryState = { scene, started: false, completed: false, lastStartAttempt: Date.now(), attempts: 0 };
    state.currentTrack = { name: 'music_victory_sequence', style: 'Victory', category: 'victory' };
    state.currentCategory = 'victory';
    if (!state.musicEnabled) return false;
    gdjs.evtTools.sound.setMusicOnChannelVolume(scene, musicChannel, 75);
    state.victoryState.attempts += 1;
    gdjs.evtTools.sound.playMusicOnChannel(scene, 'music_victory_sequence', musicChannel, false, 75, 1);
    return true;
  };
  const stopVictory = scene => {
    if (state.victoryActive || state.currentCategory === 'victory') {
      gdjs.evtTools.sound.stopMusicOnChannel(scene, musicChannel);
      state.currentTrack = null;
      state.currentCategory = '';
    }
    state.victoryActive = false;
    state.victoryState = null;
  };
  const silenceForChestEnd = scene => {
    stopCurrentTrack(scene);
    state.victoryActive = false;
    state.victoryState = null;
  };
  const updateVictory = scene => {
    if (!state.victoryActive || !state.victoryState || state.victoryState.scene !== scene || !state.musicEnabled) return;
    const playing = gdjs.evtTools.sound.isMusicOnChannelPlaying(scene, musicChannel);
    if (playing) state.victoryState.started = true;
    else if (state.victoryState.started) state.victoryState.completed = true;
    else if (!state.victoryState.completed && Date.now() - state.victoryState.lastStartAttempt >= 1500) {
      state.victoryState.lastStartAttempt = Date.now();
      state.victoryState.attempts += 1;
      gdjs.evtTools.sound.playMusicOnChannel(scene, 'music_victory_sequence', musicChannel, false, 75, 1);
    }
  };
  const updateRotation = scene => {
    if (!state.musicEnabled || !state.currentTrack || state.error) return;
    const playing = gdjs.evtTools.sound.isMusicOnChannelPlaying(scene, musicChannel);
    if (playing) { state.wasPlaying = true; return; }
    if (state.wasPlaying) { state.wasPlaying = false; startNextTrack(scene); return; }
    if (Date.now() - state.lastStartAttempt >= 1500) {
      state.lastStartAttempt = Date.now();
      gdjs.evtTools.sound.playMusicOnChannel(scene, state.currentTrack.name, musicChannel, false, 70, 1);
    }
  };
  const updateForScene = scene => {
    const sceneName = scene.getName();
    if (state.victoryActive && state.victoryState?.scene !== scene) stopVictory(scene);
    if (state.activeScene !== scene) {
      state.activeScene = scene;
      if (!state.sessionStarted) {
        state.sessionStarted = true;
        if (sceneName === 'SolutionScene') enterSolution(scene);
        else if (sceneName === 'MainMenu' || sceneName === 'TrainingScene') startApplication(scene);
      } else if (sceneName === 'MainMenu') {
        enterMainMenu(scene);
      } else if (sceneName === 'SolutionScene') {
        enterSolution(scene);
      } else if (sceneName === 'TrainingScene' && state.musicEnabled && !state.currentTrack) {
        startNextTrack(scene);
      }
    }
    gdjs.evtTools.sound.setMusicOnChannelVolume(scene, musicChannel, state.musicEnabled ? (sceneName === 'SolutionScene' ? 75 : 70) : 0);
    if (!state.musicEnabled) return;
    if (state.victoryActive) updateVictory(scene);
    else if (sceneName === 'SolutionScene') updateSolution(scene);
    else updateRotation(scene);
  };
  const setEnabled = (scene, enabled) => {
    const nextEnabled = enabled === true;
    const changed = state.musicEnabled !== nextEnabled;
    state.musicEnabled = nextEnabled;
    persistEnabled();
    if (!state.musicEnabled) {
      stopCurrentTrack(scene);
      state.solutionState = null;
      gdjs.evtTools.sound.setMusicOnChannelVolume(scene, musicChannel, 0);
      return false;
    }
    gdjs.evtTools.sound.setMusicOnChannelVolume(scene, musicChannel, 70);
    if (!changed) return true;
    state.error = '';
    const sceneName = scene.getName();
    if (sceneName === 'MainMenu') startMainTrack(scene);
    else if (sceneName === 'TrainingScene') startNextTrack(scene);
    else if (sceneName === 'SolutionScene') enterSolution(scene);
    return true;
  };
  musicGame[musicControllerKey] = { state, setEnabled, updateForScene, startVictory, stopVictory, silenceForChestEnd };
}
musicGame[musicControllerKey].updateForScene(runtimeScene);
};
gdjs.ShopSzeneCode.userFunc0xf797e0 = function GDJSInlineCode(runtimeScene) {
"use strict";
// L&L-047: Zentrales lokales Lokalisierungssystem; keine Cloud- oder Firebase-Abhängigkeit.
const localizationGame = runtimeScene.getGame();
if (!localizationGame.__lockLootI18n) {
  const storageKey = "lockloot.language.v1";
  const catalog = JSON.parse(localizationGame.getVariables().get("localizationCatalogJson").getAsString());
  const languages = new Set(catalog.supportedLanguages.map(entry => entry.code));
  let storedLanguage = "";
  try { storedLanguage = globalThis.localStorage ? String(globalThis.localStorage.getItem(storageKey) || "") : ""; } catch (error) {}
  const state = {
    catalog,
    storageKey,
    language: languages.has(storedLanguage) ? storedLanguage : catalog.defaultLanguage,
    revision: 1,
    t(key, parameters = {}) {
      const entry = catalog.strings[key];
      if (!entry) return "[MISSING:" + key + "]";
      const template = typeof entry[state.language] === "string" ? entry[state.language] : entry[catalog.defaultLanguage];
      if (typeof template !== "string") return "[MISSING:" + key + "]";
      const required = [...new Set([...template.matchAll(/\{([A-Za-z][A-Za-z0-9_]*)\}/g)].map(match => match[1]))].sort();
      const supplied = Object.keys(parameters).sort();
      if (JSON.stringify(required) !== JSON.stringify(supplied)) throw new Error("Invalid localization parameters for " + key + ": expected " + required.join(",") + "; received " + supplied.join(","));
      return template.replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, (match, name) => String(parameters[name]));
    },
    setLanguage(language) {
      if (!languages.has(language)) return false;
      if (state.language !== language) { state.language = language; state.revision += 1; }
      localizationGame.getVariables().get("localizationLanguage").setString(state.language);
      try { if (globalThis.localStorage) globalThis.localStorage.setItem(storageKey, state.language); } catch (error) {}
      return true;
    }
  };
  localizationGame.__lockLootI18n = state;
  state.setLanguage(state.language);
}
const sceneLocalization = localizationGame.__lockLootI18n;
localizationGame.getVariables().get("localizationLanguage").setString(sceneLocalization.language);
};
gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopTabCookiesObjects1Objects = Hashtable.newFrom({"ShopTabCookies": gdjs.ShopSzeneCode.GDShopTabCookiesObjects1});
gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopTabLockpicksObjects1Objects = Hashtable.newFrom({"ShopTabLockpicks": gdjs.ShopSzeneCode.GDShopTabLockpicksObjects1});
gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopCardFrameObjects1Objects = Hashtable.newFrom({"ShopCardFrame": gdjs.ShopSzeneCode.GDShopCardFrameObjects1});
gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopPremiumPanelObjects1Objects = Hashtable.newFrom({"ShopPremiumPanel": gdjs.ShopSzeneCode.GDShopPremiumPanelObjects1});
gdjs.ShopSzeneCode.userFunc0x1037320 = function GDJSInlineCode(runtimeScene) {
"use strict";
// L&L-044: Zentralen Shopkatalog laden, Wallet anzeigen und Käufe sicher deaktiviert lassen.
const shopVariables = runtimeScene.getVariables();
const shopI18n = runtimeScene.getGame().__lockLootI18n;
const shopT = (key, parameters = {}) => shopI18n.t(key, parameters);
const shopGame = runtimeScene.getGame();
const shopFallbackCatalog = Object.freeze({"shopCatalogVersion":1,"currency":"EUR","priceMode":"PLANNED_DISPLAY_ONLY","products":[{"internalProductKey":"cookies_49","category":"cookies","resourceType":"cookies","quantity":49,"plannedPriceMinorUnits":99,"bonusLabel":null,"sortOrder":10,"enabled":true,"googlePlayProductId":null},{"internalProductKey":"cookies_119","category":"cookies","resourceType":"cookies","quantity":119,"plannedPriceMinorUnits":199,"bonusLabel":"+20 %","sortOrder":20,"enabled":true,"googlePlayProductId":null},{"internalProductKey":"cookies_349","category":"cookies","resourceType":"cookies","quantity":349,"plannedPriceMinorUnits":499,"bonusLabel":"+40 %","sortOrder":30,"enabled":true,"googlePlayProductId":null},{"internalProductKey":"cookies_999","category":"cookies","resourceType":"cookies","quantity":999,"plannedPriceMinorUnits":999,"bonusLabel":"+100 %","sortOrder":40,"enabled":true,"googlePlayProductId":null},{"internalProductKey":"lockpicks_79","category":"lockpicks","resourceType":"lockpicks","quantity":79,"plannedPriceMinorUnits":99,"bonusLabel":null,"sortOrder":10,"enabled":true,"googlePlayProductId":null},{"internalProductKey":"lockpicks_191","category":"lockpicks","resourceType":"lockpicks","quantity":191,"plannedPriceMinorUnits":199,"bonusLabel":"+20 %","sortOrder":20,"enabled":true,"googlePlayProductId":null},{"internalProductKey":"lockpicks_559","category":"lockpicks","resourceType":"lockpicks","quantity":559,"plannedPriceMinorUnits":499,"bonusLabel":"+40 %","sortOrder":30,"enabled":true,"googlePlayProductId":null},{"internalProductKey":"lockpicks_1599","category":"lockpicks","resourceType":"lockpicks","quantity":1599,"plannedPriceMinorUnits":999,"bonusLabel":"+100 %","sortOrder":40,"enabled":true,"googlePlayProductId":null},{"internalProductKey":"premium_pass_30_logins","category":"premium","resourceType":"premium_pass","quantity":1,"plannedPriceMinorUnits":499,"bonusLabel":null,"sortOrder":10,"enabled":true,"googlePlayProductId":null}]});
const shopSessionKey = "__lockLootShopSession";
const shopBackendRuntime = shopGame.__lockLootPersonalRuntime ? null : shopGame.__lockLootBackendRuntime;
const shopAuthStorageKey = shopBackendRuntime ? shopBackendRuntime.sessionStorageKey : "";
const shopReadSession = () => {
  try {
    const parsed = shopBackendRuntime ? shopBackendRuntime.readSession() : null;

    return parsed && typeof parsed.idToken === "string" && typeof parsed.uid === "string" ? parsed : null;
  } catch (error) { return null; }
};
const shopSaveSession = (session) => {
  try { if (shopBackendRuntime) shopBackendRuntime.saveSession(session); } catch (error) {}
};
if (!shopGame[shopSessionKey]) shopGame[shopSessionKey] = shopReadSession() || {idToken: "", uid: ""};
const shopSession = shopGame[shopSessionKey];
const shopObjects = (name) => runtimeScene.getObjects(name).slice().sort((left, right) => (left.getY() + left.getHeight() / 2) - (right.getY() + right.getHeight() / 2) || (left.getX() + left.getWidth() / 2) - (right.getX() + right.getWidth() / 2));
const shopSetText = (name, value) => { const objects = shopObjects(name); if (objects[0] && typeof objects[0].setString === "function") objects[0].setString(value); };
const shopSetColor = (object, value) => { if (object && typeof object.setColor === "function") object.setColor(value); };
const shopSetOpacity = (object, value) => { if (object && typeof object.setOpacity === "function") object.setOpacity(value); };
const shopFitText = (object, value, sizes, wrappingWidth = 0) => {
  if (!object) return;
  object.setString(value);
  const selected = value.length > sizes[2][0] ? sizes[2][1] : value.length > sizes[1][0] ? sizes[1][1] : sizes[0][1];
  if (typeof object.setCharacterSize === "function") object.setCharacterSize(selected);
  if (wrappingWidth && typeof object.setWrapping === "function") { object.setWrapping(true); object.setWrappingWidth(wrappingWidth); }
};
const shopFormatPrice = (minorUnits) => shopT("shop.price", { amount: (minorUnits / 100).toFixed(2).replace(".", shopI18n.language === "de" ? "," : ".") });
const shopValidateCatalog = (catalog) => {
  const validProduct = (product) => product && typeof product.internalProductKey === "string" &&
    ["cookies", "lockpicks", "premium"].includes(product.category) &&
    Number.isSafeInteger(product.quantity) && product.quantity > 0 &&
    Number.isSafeInteger(product.plannedPriceMinorUnits) && product.plannedPriceMinorUnits > 0 &&
    Number.isSafeInteger(product.sortOrder) && typeof product.enabled === "boolean" &&
    (product.bonusLabel === null || typeof product.bonusLabel === "string") &&
    (product.googlePlayProductId === null || typeof product.googlePlayProductId === "string");
  if (!catalog || catalog.shopCatalogVersion !== 1 || catalog.currency !== "EUR" ||
      catalog.priceMode !== "PLANNED_DISPLAY_ONLY" || !Array.isArray(catalog.products) ||
      !catalog.products.every(validProduct)) throw Object.assign(new Error("Ungültiger Shopkatalog."), {status: "INVALID_RESPONSE"});
  return catalog;
};
const shopValidateWallet = (wallet) => {
  if (!wallet || !Number.isSafeInteger(wallet.cookies) || wallet.cookies < 0 ||
      !Number.isSafeInteger(wallet.lockpicks) || wallet.lockpicks < 0 ||
      !Number.isSafeInteger(wallet.revision) || wallet.revision < 0) {
    throw Object.assign(new Error("Ungültige Wallet-Antwort."), {status: "INVALID_RESPONSE"});
  }
  return {cookies: wallet.cookies, lockpicks: wallet.lockpicks, revision: wallet.revision};
};
const shopRender = (state) => {
  const category = state.category;
  const products = state.catalog.products.filter((entry) => entry.enabled && entry.category === category).sort((a, b) => a.sortOrder - b.sortOrder).slice(0, 4);
  const cards = shopObjects("ShopCardFrame");
  const icons = shopObjects("ShopCardIcon");
  const titles = shopObjects("ShopCardTitleText");
  const quantities = shopObjects("ShopCardQuantityText");
  const prices = shopObjects("ShopCardPriceText");
  const bonuses = shopObjects("ShopCardBonusText");
  for (const cardText of [...titles, ...quantities, ...prices, ...bonuses]) {
    if (typeof cardText.showShadow === "function") cardText.showShadow(false);
    if (typeof cardText.setOutlineThickness === "function") cardText.setOutlineThickness(1);
  }
  for (let index = 0; index < 4; index += 1) {
    const product = products[index];
    const visible = Boolean(product);
    for (const object of [cards[index], icons[index], titles[index], quantities[index], prices[index], bonuses[index]]) shopSetOpacity(object, visible ? 255 : 0);
    if (!product) continue;
    if (icons[index] && typeof icons[index].setAnimation === "function") icons[index].setAnimation((category === "cookies" ? 0 : 4) + index);
    shopFitText(titles[index], shopT("shop.product." + product.internalProductKey), [[12, 15], [16, 13], [22, 12]], 180);
    const quantitySizes = category === "cookies" ? [[13, 22], [18, 18], [24, 15]] : [[13, 18], [18, 17], [24, 15]];
    shopFitText(quantities[index], shopT(category === "cookies" ? "shop.quantity_cookies" : "shop.quantity_lockpicks", { quantity: product.quantity }), quantitySizes);
    shopFitText(prices[index], shopFormatPrice(product.plannedPriceMinorUnits), [[11, 19], [16, 15], [24, 13]]);
    shopFitText(bonuses[index], product.bonusLabel ? shopT("shop.volume_bonus", { bonus: product.bonusLabel }) : shopT("shop.base_offer"), [[23, 15], [32, 14], [44, 12]], 180);
    shopSetColor(bonuses[index], product.bonusLabel ? "146;57;18" : "91;74;51");
  }
  const cookieTabs = shopObjects("ShopTabCookies");
  const lockpickTabs = shopObjects("ShopTabLockpicks");
  const cookieTabTexts = shopObjects("ShopTabCookiesText");
  const lockpickTabTexts = shopObjects("ShopTabLockpicksText");
  shopSetColor(cookieTabs[0], category === "cookies" ? "255;228;144" : "165;148;128");
  shopSetColor(lockpickTabs[0], category === "lockpicks" ? "225;242;248" : "165;148;128");
  shopSetOpacity(cookieTabs[0], category === "cookies" ? 255 : 208);
  shopSetOpacity(lockpickTabs[0], category === "lockpicks" ? 255 : 208);
  shopSetColor(cookieTabTexts[0], category === "cookies" ? "70;35;15" : "128;109;90");
  shopSetColor(lockpickTabTexts[0], category === "lockpicks" ? "55;64;70" : "128;109;90");
  shopSetOpacity(cookieTabTexts[0], category === "cookies" ? 255 : 228);
  shopSetOpacity(lockpickTabTexts[0], category === "lockpicks" ? 255 : 228);
  shopVariables.get("ShopCategory").setString(category);
  shopVariables.get("ShopCatalogVersion").setNumber(state.catalog.shopCatalogVersion);
  shopVariables.get("ShopBackendAvailable").setBoolean(state.backendAvailable);
  shopVariables.get("ShopPremiumEntitled").setBoolean(state.premiumEntitled);
  // L&L-047-Kompatibilität: "shop.inventory" bleibt im Katalog; L&L-048 rendert hier keine Walletwörter.
  const premiumPanels = shopObjects("ShopPremiumPanel"); const premiumBadges = shopObjects("ShopPremiumBadge"); const premiumStatuses = shopObjects("ShopPremiumStatusText");
  for (const premiumBadge of premiumBadges) shopSetOpacity(premiumBadge, state.premiumEntitled ? 255 : 105);
  shopSetColor(premiumPanels[0], state.premiumEntitled ? "255;255;255" : "170;160;170");
  shopSetColor(premiumStatuses[0], state.premiumEntitled ? "255;225;116" : "200;184;210");
  shopFitText(premiumStatuses[0], state.premiumEntitled ? shopT("shop.premium_active") : shopT("shop.premium_inactive"), [[32, 14], [42, 12], [54, 10]], 500);
  shopFitText(shopObjects("ShopStatusText")[0], state.statusMessage, [[54, 15], [74, 12], [96, 10]], 600);
};
const shopSetStatus = (state, message) => { state.statusMessage = message; shopVariables.get("ShopStatusMessage").setString(message); shopSetText("ShopStatusText", message); };

if (runtimeScene.getTimeManager().isFirstFrame()) {
  if(shopGame.__lockLootPersonalRuntime){const state={catalog:shopValidateCatalog(shopFallbackCatalog),category:'cookies',wallet:null,premiumEntitled:false,backendAvailable:false,statusMessage:shopT('shop.catalog_planned')};runtimeScene.__lockLootShopScene=state;shopRender(state);}else{
  const backendRuntime = shopGame.__lockLootBackendRuntime;
  if (!backendRuntime || !backendRuntime.enabled) throw Object.assign(new Error('Backendumgebung ist deaktiviert.'), { status: 'ENVIRONMENT_BLOCKED' });
  const endpoints = backendRuntime.endpoints;
  const callCallable = (endpoint, data, idToken) => backendRuntime.callCallable(endpoint, data, idToken);
  const state = {catalog: shopValidateCatalog(shopFallbackCatalog), category: "cookies", wallet: null, premiumEntitled: false, backendAvailable: false, statusMessage: shopT("shop.catalog_planned")};
  runtimeScene.__lockLootShopScene = state;
  shopRender(state);
  const authenticate = async () => {
    const auth = await backendRuntime.authenticate(false);
    shopSession.idToken = auth.idToken; shopSession.uid = auth.uid; shopSession.refreshToken = auth.refreshToken || ''; shopSaveSession(shopSession);
  };
  const load = async (retry) => {
    if (!shopSession.idToken) await authenticate();
    try {
      await backendRuntime.prepare("L&L-044");
      const snapshot = await callCallable(endpoints.bootstrap, {integration: "L&L-044"}, shopSession.idToken);
      if (!snapshot || snapshot.uid !== shopSession.uid) throw Object.assign(new Error("Bootstrap-UID stimmt nicht."), {status: "INVALID_RESPONSE"});
      state.wallet = shopValidateWallet(snapshot);
      const hud = shopGame.__lockLootResourceHud;
      if (hud) hud.acceptConfirmed(state.wallet, shopSession.uid, runtimeScene);
      state.catalog = shopValidateCatalog(snapshot.shopCatalog);
      state.premiumEntitled = Boolean(snapshot.calendar && snapshot.calendar.premiumEntitled === true);
      state.backendAvailable = true;
      shopVariables.get("ShopWalletCookies").setNumber(state.wallet.cookies);
      shopVariables.get("ShopWalletLockpicks").setNumber(state.wallet.lockpicks);
      shopSetStatus(state, shopT("shop.server_loaded"));
      shopRender(state);
    } catch (error) {
      if (retry && error?.status === "UNAUTHENTICATED") { shopSession.idToken = ""; shopSession.uid = ""; return load(false); }
      throw error;
    }
  };
  void load(true).catch(() => {
    if (runtimeScene.__lockLootShopScene !== state) return;
    state.backendAvailable = false; state.wallet = null; state.premiumEntitled = false;
    shopSetStatus(state, shopT("shop.backend_offline"));
    shopRender(state);
  });
  }
}

const shopState = runtimeScene.__lockLootShopScene;
const shopActionVariable = shopVariables.get("ShopAction");
const shopAction = shopActionVariable.getAsString();
if (shopState && shopAction) {
  shopActionVariable.setString("");
  if (shopAction === "category-cookies" || shopAction === "category-lockpicks") {
    shopState.category = shopAction === "category-cookies" ? "cookies" : "lockpicks";
    shopSetStatus(shopState, shopState.category === "cookies" ? shopT("shop.cookies_disabled") : shopT("shop.lockpicks_disabled"));
    shopRender(shopState);
  } else if (shopAction === "product" || shopAction === "premium") {
    // L&L-044: Kein Kauf, keine Walletgutschrift und keine Premiumaktivierung.
    shopSetStatus(shopState, shopT("shop.purchases_later"));
    shopRender(shopState);
  }
}
};
gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopCalendarButtonObjects1Objects = Hashtable.newFrom({"ShopCalendarButton": gdjs.ShopSzeneCode.GDShopCalendarButtonObjects1});
gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopBackButtonObjects1Objects = Hashtable.newFrom({"ShopBackButton": gdjs.ShopSzeneCode.GDShopBackButtonObjects1});
gdjs.ShopSzeneCode.userFunc0x1036b00 = function GDJSInlineCode(runtimeScene) {
"use strict";
// L&L-047: Statische Shop-Spielertexte aus dem zentralen Katalog.
const i18n = runtimeScene.getGame().__lockLootI18n;
if (!runtimeScene.__lockLootL047Shop || runtimeScene.__lockLootL047Shop !== i18n.revision) {
  runtimeScene.__lockLootL047Shop = i18n.revision;
  const set = (name, key) => { const object = runtimeScene.getObjects(name)[0]; if (object) object.setString(i18n.t(key)); };
  set("ShopTitleText", "shop.title"); set("ShopTabCookiesText", "shop.cookies"); set("ShopTabLockpicksText", "shop.lockpicks");
  set("ShopPremiumTitleText", "shop.premium_title"); set("ShopPremiumBodyText", "shop.premium_body"); set("ShopPremiumPriceText", "shop.premium_price");
  set("ShopCalendarButtonText", "shop.calendar"); set("ShopBackButtonText", "shop.back");
  const state = runtimeScene.__lockLootShopScene; if (state && typeof shopRender === "function") shopRender(state);
}
};
gdjs.ShopSzeneCode.userFunc0xf5c6e8 = function GDJSInlineCode(runtimeScene) {
"use strict";
// L&L-048: Zentrales, rein lesendes Ressourcen-HUD aus bestätigten Serverantworten.
const resourceHudGame = runtimeScene.getGame();
if (!resourceHudGame.__lockLootResourceHud) {
  const resourceHudConfig = JSON.parse(resourceHudGame.getVariables().get("resourceHudConfigJson").getAsString());
  const resourceHudStorageKey = "lockloot.wallet-confirmed.v1";
  const resourceHudAuthStorageKey = resourceHudGame.__lockLootBackendRuntime ? resourceHudGame.__lockLootBackendRuntime.sessionStorageKey : "__lockLootL040LocalAuth";
  const normalizeWallet = (wallet) => {
    if (!wallet || !Number.isSafeInteger(wallet.cookies) || wallet.cookies < 0 || !Number.isSafeInteger(wallet.lockpicks) || wallet.lockpicks < 0 || !Number.isSafeInteger(wallet.revision) || wallet.revision < 0) return null;
    return {cookies: wallet.cookies, lockpicks: wallet.lockpicks, revision: wallet.revision};
  };
  const readAuthUid = () => {
    try {
      const backendUid = resourceHudGame.__lockLootBackendRuntime ? resourceHudGame.__lockLootBackendRuntime.getUid() : "";
      if (backendUid) return backendUid;
      const raw = globalThis.localStorage ? globalThis.localStorage.getItem(resourceHudAuthStorageKey) : "";
      const session = raw ? JSON.parse(raw) : null;
      return session && typeof session.uid === "string" ? session.uid : "";
    } catch (error) { return ""; }
  };
  const readConfirmed = () => {
    try {
      const raw = globalThis.localStorage ? globalThis.localStorage.getItem(resourceHudStorageKey) : "";
      const cached = raw ? JSON.parse(raw) : null;
      const wallet = normalizeWallet(cached);
      const activeUid = readAuthUid();
      return wallet && activeUid && cached.uid === activeUid ? {...wallet, uid: activeUid} : null;
    } catch (error) { return null; }
  };
  const objects = (scene, name) => scene.getObjects(name);
  const place = (object, x, y, width, height, zOrder) => {
    if (!object) return;
    object.setPosition(x, y);
    if (typeof object.setWidth === "function") object.setWidth(width);
    if (typeof object.setHeight === "function") object.setHeight(height);
    if (typeof object.setZOrder === "function") object.setZOrder(zOrder);
  };
  const state = {
    config: Object.freeze(resourceHudConfig),
    confirmed: readConfirmed(),
    acceptConfirmed(wallet, uid, scene) {
      const safeWallet = normalizeWallet(wallet);
      if (!safeWallet || typeof uid !== "string" || !uid) return false;
      state.confirmed = {...safeWallet, uid};
      try {
        if (globalThis.localStorage) globalThis.localStorage.setItem(resourceHudStorageKey, JSON.stringify(state.confirmed));
      } catch (error) {}
      if (scene) state.render(scene);
      return true;
    },
    render(scene) {
      const c = state.config;
      const firstY = c.anchorY;
      const secondY = c.anchorY + c.rowHeight + c.rowGap;
      place(objects(scene, "ResourceHudCookieFrame")[0], c.anchorX, firstY, c.width, c.rowHeight, c.frameZ);
      place(objects(scene, "ResourceHudLockpickFrame")[0], c.anchorX, secondY, c.width, c.rowHeight, c.frameZ);
      place(objects(scene, "ResourceHudCookieIcon")[0], c.anchorX + c.iconInsetX, firstY + c.iconInsetY, c.iconSize, c.iconSize, c.iconZ);
      place(objects(scene, "ResourceHudLockpickIcon")[0], c.anchorX + c.iconInsetX, secondY + c.iconInsetY, c.iconSize, c.iconSize, c.iconZ);
      const cookieText = objects(scene, "ResourceHudCookiesText")[0];
      const lockpickText = objects(scene, "ResourceHudLockpicksText")[0];
      place(cookieText, c.anchorX + c.textOffsetX, firstY + c.textInsetY, c.textWidth, c.textHeight, c.textZ);
      place(lockpickText, c.anchorX + c.textOffsetX, secondY + c.textInsetY, c.textWidth, c.textHeight, c.textZ);
      const value = state.confirmed;
      if (cookieText) {
        cookieText.setString(value ? String(value.cookies) : c.unavailableText);
        if (typeof cookieText.setCharacterSize === "function") cookieText.setCharacterSize(c.fontSize);
      }
      if (lockpickText) {
        lockpickText.setString(value ? String(value.lockpicks) : c.unavailableText);
        if (typeof lockpickText.setCharacterSize === "function") lockpickText.setCharacterSize(c.fontSize);
      }
    }
  };
  resourceHudGame.__lockLootResourceHud = state;
}
const resourceHud = resourceHudGame.__lockLootResourceHud;
if (!runtimeScene.getObjects("ResourceHudCookieFrame").length) {
  gdjs.evtTools.runtimeScene.createObjectsFromExternalLayout(runtimeScene, "SharedResourceHUD_720x1280", 0, 0, 0);
}
resourceHud.render(runtimeScene);
};
gdjs.ShopSzeneCode.eventsList0 = function(runtimeScene) {

{


gdjs.ShopSzeneCode.userFunc0x1036ce8(runtimeScene);

}


{


gdjs.ShopSzeneCode.userFunc0x10e2820(runtimeScene);

}


{


gdjs.ShopSzeneCode.userFunc0x10da698(runtimeScene);

}


{


gdjs.ShopSzeneCode.userFunc0xf8a140(runtimeScene);

}


{


gdjs.ShopSzeneCode.userFunc0xf797e0(runtimeScene);

}


{

gdjs.copyArray(runtimeScene.getObjects("ShopTabCookies"), gdjs.ShopSzeneCode.GDShopTabCookiesObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopTabCookiesObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("category-cookies");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ShopTabLockpicks"), gdjs.ShopSzeneCode.GDShopTabLockpicksObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopTabLockpicksObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("category-lockpicks");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ShopCardFrame"), gdjs.ShopSzeneCode.GDShopCardFrameObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopCardFrameObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("product");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ShopPremiumPanel"), gdjs.ShopSzeneCode.GDShopPremiumPanelObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopPremiumPanelObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setString("premium");
}
}

}


{


gdjs.ShopSzeneCode.userFunc0x1037320(runtimeScene);

}


{

gdjs.copyArray(runtimeScene.getObjects("ShopCalendarButton"), gdjs.ShopSzeneCode.GDShopCalendarButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopCalendarButtonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "TreasureCalendarScene", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ShopBackButton"), gdjs.ShopSzeneCode.GDShopBackButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.ShopSzeneCode.mapOfGDgdjs_9546ShopSzeneCode_9546GDShopBackButtonObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(8).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "TreasureCalendarScene", false);
}
}

}


{


gdjs.ShopSzeneCode.userFunc0x1036b00(runtimeScene);

}


{


gdjs.ShopSzeneCode.userFunc0xf5c6e8(runtimeScene);

}


};

gdjs.ShopSzeneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ShopSzeneCode.GDShopBackgroundObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopBackgroundObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopTabCookiesObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopTabCookiesObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopTabLockpicksObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopTabLockpicksObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardFrameObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardFrameObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardIconObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardIconObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumPanelObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumPanelObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumBadgeObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumBadgeObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopBackButtonObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopBackButtonObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopTitleTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopTitleTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopTabCookiesTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopTabCookiesTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopTabLockpicksTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopTabLockpicksTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardTitleTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardTitleTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardQuantityTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardQuantityTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardPriceTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardPriceTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardBonusTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardBonusTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumTitleTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumTitleTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumBodyTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumBodyTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumPriceTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumPriceTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumStatusTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumStatusTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopStatusTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopStatusTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCalendarButtonObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCalendarButtonObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCalendarButtonTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCalendarButtonTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopBackButtonTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopBackButtonTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDStagingBadgeObjects1.length = 0;
gdjs.ShopSzeneCode.GDStagingBadgeObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookieFrameObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookieFrameObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpickFrameObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpickFrameObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookieIconObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookieIconObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpickIconObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpickIconObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookiesTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookiesTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpicksTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpicksTextObjects2.length = 0;

gdjs.ShopSzeneCode.eventsList0(runtimeScene);
gdjs.ShopSzeneCode.GDShopBackgroundObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopBackgroundObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopTabCookiesObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopTabCookiesObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopTabLockpicksObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopTabLockpicksObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardFrameObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardFrameObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardIconObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardIconObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumPanelObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumPanelObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumBadgeObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumBadgeObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopBackButtonObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopBackButtonObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopTitleTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopTitleTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopTabCookiesTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopTabCookiesTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopTabLockpicksTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopTabLockpicksTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardTitleTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardTitleTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardQuantityTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardQuantityTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardPriceTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardPriceTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCardBonusTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCardBonusTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumTitleTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumTitleTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumBodyTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumBodyTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumPriceTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumPriceTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumStatusTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopPremiumStatusTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopStatusTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopStatusTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCalendarButtonObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCalendarButtonObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopCalendarButtonTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopCalendarButtonTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDShopBackButtonTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDShopBackButtonTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDStagingBadgeObjects1.length = 0;
gdjs.ShopSzeneCode.GDStagingBadgeObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookieFrameObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookieFrameObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpickFrameObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpickFrameObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookieIconObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookieIconObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpickIconObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpickIconObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookiesTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudCookiesTextObjects2.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpicksTextObjects1.length = 0;
gdjs.ShopSzeneCode.GDResourceHudLockpicksTextObjects2.length = 0;


return;

}

gdjs['ShopSzeneCode'] = gdjs.ShopSzeneCode;
