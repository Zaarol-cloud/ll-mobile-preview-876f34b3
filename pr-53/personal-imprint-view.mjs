// Anbieterangaben von Sven für das öffentliche Impressum bestätigt (27.11.2026).
const provider = Object.freeze({name:'Sven Majunke',street:'im Pfarrgarten 3',city:'73770 Denkendorf',country:'Deutschland',email:'sven.majunke@hotmail.de'});

export function createImprintView() {
  let scene=null,button=null,dialog=null,disposed=false;
  const element=(tag,text,style={})=>{const e=document.createElement(tag);if(text)e.textContent=text;Object.assign(e.style,style);return e;};
  const stop=e=>e.stopPropagation();
  const isolate=node=>{for(const type of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click','keydown','keyup'])node.addEventListener(type,stop);};
  const english=()=>scene?.getGame().__lockLootI18n?.language==='en';
  function close(){if(!dialog)return;const old=dialog;dialog=null;old.close();old.remove();button?.focus({preventScroll:true});}
  function open(){
    if(disposed||dialog||!scene||scene.getName()!=='MainMenu')return;
    const en=english(),panel=element('dialog',null,{boxSizing:'border-box',width:'calc(100% - 32px)',maxWidth:'400px',maxHeight:'calc(100% - 32px)',padding:'24px',border:'2px solid #a77b30',borderRadius:'14px',background:'#fff3d3',color:'#302619',fontFamily:'Arial, sans-serif',fontSize:'18px',lineHeight:'1.55',boxShadow:'0 12px 48px #0008',overflowY:'auto'});
    panel.dataset.lockLootImprint='dialog';panel.setAttribute('aria-labelledby','lockloot-imprint-title');panel.setAttribute('aria-modal','true');panel.lang=en?'en':'de';
    const title=element('h1',en?'Legal notice':'Impressum',{fontSize:'25px',margin:'0 0 20px',color:'#193b43'});title.id='lockloot-imprint-title';
    const address=element('p',null,{margin:'0 0 18px'});
    for(const [i,line] of [provider.name,provider.street,provider.city,en?'Germany':provider.country].entries()){if(i)address.append(document.createElement('br'));address.append(document.createTextNode(line));}
    const email=element('a',provider.email,{color:'#16566b',overflowWrap:'anywhere'});email.href='mailto:'+provider.email;
    const contact=element('p',null,{margin:'0 0 24px'});contact.append(email);
    const exit=element('button',en?'Close':'Schließen',{display:'block',width:'100%',minHeight:'44px',border:'1px solid #245361',borderRadius:'8px',background:'#193f4e',color:'#fff3d3',font:'bold 17px Arial, sans-serif',cursor:'pointer'});exit.type='button';exit.autofocus=true;
    exit.addEventListener('click',close);panel.addEventListener('cancel',e=>{e.preventDefault();close();});
    isolate(panel);panel.append(title,address,contact,exit);document.body.append(panel);dialog=panel;panel.showModal();exit.focus();
  }
  function leave(owner){if(owner&&owner!==scene)return;close();button?.remove();button=null;scene=null;}
  function tick(next){
    if(disposed)return;
    if(next?.getName()!=='MainMenu'){leave();return;}
    if(scene!==next){leave();scene=next;}
    if(!button){button=element('button',null,{position:'fixed',zIndex:'9999',boxSizing:'border-box',width:'112px',height:'36px',padding:'0',border:'0',borderRadius:'6px',background:'transparent',color:'#382411',font:'13px Arial, sans-serif',textDecoration:'underline',textUnderlineOffset:'3px',cursor:'pointer',touchAction:'manipulation'});button.type='button';button.dataset.lockLootImprint='button';button.addEventListener('click',open);isolate(button);document.body.append(button);}
    button.textContent=english()?'Legal notice':'Impressum';
    const rect=scene.getGame().getRenderer().getCanvas().getBoundingClientRect();
    button.style.left=(rect.left+(rect.width-112)/2)+'px';button.style.top=(rect.bottom-38)+'px';
  }
  return Object.freeze({tick,leave,close,dispose(){leave();disposed=true;}});
}
