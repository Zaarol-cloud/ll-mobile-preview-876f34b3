// Anbieterangaben von Sven für das öffentliche Impressum bestätigt (27.11.2026).
const provider = Object.freeze({name:'Sven Majunke',street:'im Pfarrgarten 3',city:'73770 Denkendorf',country:'Deutschland',email:'sven.majunke@hotmail.de'});

export function createImprintView({profile='PUBLIC_DEMO'}={}) {
  if(!['PUBLIC_DEMO','PERSONAL_SDK_LOCAL'].includes(profile))throw Error('LEGAL_PROFILE_REQUIRED');
  const privateProfile=profile==='PERSONAL_SDK_LOCAL',overrides=new Set(['scope','intro','local_title','local_body','local_delete','basis_body','hosting_title','hosting_body','github_link','metrics_body','purchase_status','purchase_demo','play_body']);
  let returnTo=null;
  let scene=null,footer=null,imprintButton=null,privacyButton=null,dialog=null,disposed=false,lastOpener=null;
  const element=(tag,text,style={})=>{const e=document.createElement(tag);if(text)e.textContent=text;Object.assign(e.style,style);return e;};
  const stop=e=>e.stopPropagation();
  const isolate=node=>{for(const type of ['pointerdown','pointerup','pointermove','pointercancel','mousedown','mouseup','touchstart','touchend','touchmove','touchcancel','click','dblclick','keydown','keyup'])node.addEventListener(type,stop);};
  const en=()=>scene?.getGame().__lockLootI18n?.language==='en';
  const t=key=>scene.getGame().__lockLootI18n.t((privateProfile&&overrides.has(key)?'account.test_legal.':'legal.')+key);
  function close(restore=true){if(!dialog)return;const old=dialog;dialog=null;old.close();old.remove();if(restore){const callback=returnTo;returnTo=null;if(callback&&scene?.getName()==='ShopSzene')callback();else lastOpener?.focus({preventScroll:true});}}
  function external(label,url){const a=element('a',label,{color:'#16566b',display:'inline-block',padding:'10px 0',minHeight:'44px',boxSizing:'border-box',overflowWrap:'anywhere'});a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer';return a;}
  function address(panel){const p=element('p',null,{margin:'8px 0 12px'});for(const [i,line]of [provider.name,provider.street,provider.city,en()?'Germany':provider.country].entries()){if(i)p.append(document.createElement('br'));p.append(document.createTextNode(line));}panel.append(p);const mail=external(provider.email,'mailto:'+provider.email);mail.removeAttribute('target');panel.append(mail);}
  function link(label,run){const b=element('button',label,{padding:'8px 4px',minHeight:'44px',border:'0',background:'transparent',color:'#16566b',font:'inherit',textDecoration:'underline',textUnderlineOffset:'3px',cursor:'pointer'});b.type='button';b.addEventListener('click',run);return b;}
  function open(kind='imprint',nested=false){
    if(disposed||!scene||scene.getName()!=='ShopSzene')return;close(false);
    const panel=element('dialog',null,{boxSizing:'border-box',width:'calc(100% - 24px)',maxWidth:'440px',maxHeight:'calc(100% - 24px)',padding:'20px',border:'2px solid #a77b30',borderRadius:'14px',background:'#fff3d3',color:'#302619',fontFamily:'Arial, sans-serif',fontSize:'17px',lineHeight:'1.55',boxShadow:'0 12px 48px #0008',overflowY:'auto',overscrollBehavior:'contain'});
    panel.dataset.lockLootLegalView=kind;if(kind==='imprint')panel.dataset.lockLootImprint='dialog';panel.lang=en()?'en':'de';panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby','lockloot-legal-title');
    const back=()=>nested?open('privacy'):close(),header=element('div',null,{marginBottom:'16px'});
    const title=element('h1',t(kind==='privacy'?'privacy':kind==='purchases'?'purchases':'imprint'),{fontSize:'24px',lineHeight:'1.2',margin:'0',color:'#193b43',overflowWrap:'anywhere'});title.id='lockloot-legal-title';title.tabIndex=-1;header.append(title);panel.append(header);
    const section=(heading,body)=>{panel.append(element('h2',t(heading),{fontSize:'19px',lineHeight:'1.3',margin:'22px 0 8px',color:'#193b43'}));if(body)panel.append(element('p',t(body),{margin:'0 0 14px'}));};
    if(kind==='imprint'){address(panel);const privacyLink=link(t('privacy'),()=>open('privacy'));privacyLink.style.display='block';privacyLink.style.marginTop='12px';panel.append(privacyLink);}
    else if(kind==='privacy'){
      section('scope','intro');section('controller');address(panel);section('local_title','local_body');panel.append(element('p',t('local_delete')));section('basis_title','basis_body');section('hosting_title','hosting_body');panel.append(external(t('github_link'),privateProfile?'https://policies.google.com/privacy':'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement'));section('metrics_title','metrics_body');section('controller','contact_body');section('rights_title','rights_body');
      const purchases=link(t('purchases'),()=>open('purchases',true));purchases.dataset.legalPurchases='';purchases.style.display='block';panel.append(purchases);
    }else{
      section('purchase_status','purchase_demo');section('play_title','play_body');section('refunds_title','refunds_body');panel.append(external(t('refunds_link'),en()?'https://support.google.com/googleplay/answer/15576634?hl=en':'https://support.google.com/googleplay/answer/15576634?hl=de'));
    }
    const content=element('div',null,{overflowY:'auto',overscrollBehavior:'contain',minHeight:'0',flex:'1 1 auto'});content.dataset.legalContent='';content.append(...panel.childNodes);panel.append(content);Object.assign(panel.style,{display:'flex',flexDirection:'column',overflowY:'hidden'});
    const exit=element('button',nested||returnTo?t('back'):t('shop'),{display:'block',width:'fit-content',maxWidth:'100%',minWidth:'100px',flexShrink:'0',marginLeft:'auto',minHeight:'46px',marginTop:'16px',padding:'8px',border:'1px solid #245361',borderRadius:'8px',background:'#193f4e',color:'#fff3d3',font:'bold 17px Arial, sans-serif',cursor:'pointer'});exit.type='button';exit.dataset.legalClose='';exit.addEventListener('click',back);panel.addEventListener('cancel',e=>{e.preventDefault();back();});isolate(panel);panel.append(exit);document.body.append(panel);dialog=panel;panel.showModal();title.focus({preventScroll:true});panel.scrollTop=0;content.scrollTop=0;
  }
  function leave(owner){if(owner&&owner!==scene)return;returnTo=null;close(false);footer?.remove();footer=null;imprintButton=null;privacyButton=null;lastOpener=null;scene=null;}
  function tick(next){
    if(disposed)return;if(next?.getName()!=='ShopSzene'){leave();return;}if(scene!==next){leave();scene=next;}
    if(!footer){footer=element('nav',null,{position:'fixed',zIndex:'9999',boxSizing:'border-box',display:'flex',alignItems:'center',gap:'8px',height:'44px'});footer.dataset.lockLootLegalFooter='';
      const add=(kind)=>{const b=element('button',null,{flex:'1 1 0',minWidth:'0',height:'44px',boxSizing:'border-box',position:'relative',padding:'0 4px',lineHeight:'26px',border:'0',borderRadius:'6px',background:'transparent',color:'#ffe3a2',textShadow:'0 1px 2px #000,0 0 3px #000',font:'14px Arial, sans-serif',whiteSpace:'nowrap',textDecoration:'underline',textUnderlineOffset:'3px',cursor:'pointer',touchAction:'manipulation'});b.type='button';b.addEventListener('click',()=>{returnTo=null;lastOpener=b;open(kind);});footer.append(b);return b;};imprintButton=add('imprint');imprintButton.dataset.lockLootImprint='button';const separator=element('span','·',{color:'#ffe3a2',font:'18px Arial, sans-serif',textShadow:'0 1px 2px #000'});separator.setAttribute('aria-hidden','true');footer.append(separator);privacyButton=add('privacy');privacyButton.dataset.lockLootPrivacy='button';isolate(footer);document.body.append(footer);}
    imprintButton.textContent=t('imprint');privacyButton.textContent=t('privacy');footer.setAttribute('aria-label',en()?'Legal information':'Rechtliche Informationen');
    const rect=scene.getGame().getRenderer().getCanvas().getBoundingClientRect(),width=Math.min(300,Math.max(0,rect.width-12));footer.style.width=width+'px';footer.style.left=(rect.left+(rect.width-width)/2)+'px';footer.style.top=(rect.bottom-48)+'px';for(const b of [imprintButton,privacyButton])b.style.fontSize=width<240?'12px':'14px';
  }
  const pageHidden=()=>{returnTo=null;close(false);};window.addEventListener('pagehide',pageHidden);
  return Object.freeze({tick,leave,close,openPrivacy({onClose}={}){if(disposed||scene?.getName()!=='ShopSzene')return false;if(onClose!==undefined&&typeof onClose!=='function')throw Error('LEGAL_RETURN_REQUIRED');returnTo=onClose??null;open('privacy');return true;},dispose(){leave();disposed=true;window.removeEventListener('pagehide',pageHidden);}});
}
