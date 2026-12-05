import {requireSurpriseReward} from './personal-player-surprise-contract.mjs';
// Own confirmed end receipt only. No eligibility hint, preview or missed-reward message.
export function createSurpriseView(){let root=null;
 const clear=()=>{root?.remove();root=null;};
 function tick(scene){const p=scene?.__lockLootChestEndPresentation,state=p?.flow?.publicState?.(),reward=p?.snapshot?.surprise;
  if(scene?.getName()!=='TrainingScene'||p?.snapshot?.outcome!=='self'||state?.phase!=='winnerReward'||reward==null){clear();return;}
  const b=requireSurpriseReward(reward),game=scene.getGame(),t=(key,params={})=>game.__lockLootI18n.t('personal.surprise_'+key,params);
  if(!root){root=document.createElement('section');root.dataset.lockLootSurprise='';root.setAttribute('role','note');root.style.cssText='position:fixed;z-index:10001;box-sizing:border-box;pointer-events:none;text-align:center;border:1px solid #ba924c;border-radius:6px;background:linear-gradient(#123e4ce8,#092d39f5);box-shadow:0 2px 6px #0006;color:#ffefc2;font-family:Arial,sans-serif;line-height:1.3;';const heading=document.createElement('div'),detail=document.createElement('div');heading.dataset.surpriseTitle='';detail.dataset.surpriseLoot='';heading.style.cssText='font-weight:bold;color:#ffce64;margin-bottom:4px;';root.append(heading,detail);document.body.append(root);}
  root.firstChild.textContent=t('title');
  const signature=JSON.stringify([game.__lockLootI18n.language,b]);
  if(root.dataset.rewardSignature!==signature){
   root.dataset.rewardSignature=signature;const detail=root.lastChild;detail.replaceChildren();
   const basic=[];for(const key of ['cookies','lockpicks','points'])if(b[key])basic.push(t(key+(b[key]===1?'_one':'_many'),{count:b[key]}));
   if(basic.length)detail.append(document.createTextNode(basic.join(' · ')));
   for(const [key,percent]of [['p5',5],['p10',10],['p25',25]])if(b.boosters[key]){
    const item=document.createElement('span');item.style.cssText='display:inline-flex;align-items:center;gap:4px;margin:2px 4px;';
    const resource=game.getGameData().resources.resources.find(r=>r.name==='booster_'+percent+'_grok.png');
    if(resource){const icon=document.createElement('img');icon.src=new URL(resource.file,document.baseURI).href;icon.alt='';icon.width=28;icon.height=28;icon.style.cssText='width:28px;height:28px;object-fit:contain;';item.append(icon);}
    item.append(document.createTextNode(t('booster'+(b.boosters[key]===1?'_one':'_many'),{count:b.boosters[key],percent})));detail.append(item);
   }
  }
  const canvas=game.getRenderer().getCanvas().getBoundingClientRect(),width=game.getGameResolutionWidth(),height=game.getGameResolutionHeight(),sx=canvas.width/width,sy=canvas.height/height,portrait=height>=width;
  const box=portrait?{x:64,y:1016,w:592,h:126}:{x:40,y:210,w:490,h:140};
  Object.assign(root.style,{left:canvas.left+box.x*sx+'px',top:canvas.top+box.y*sy+'px',width:box.w*sx+'px',minHeight:box.h*sy+'px',padding:Math.max(6,12*sy)+'px '+Math.max(7,14*sx)+'px',fontSize:Math.max(12,25*sy)+'px'});root.firstChild.style.fontSize=Math.max(13,28*sy)+'px';
 }
 return Object.freeze({tick,clear,dispose:clear});
}
