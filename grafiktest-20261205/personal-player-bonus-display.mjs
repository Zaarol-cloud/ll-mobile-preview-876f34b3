import * as bonus from './personal-player-surprise-contract.mjs';
import {instance} from './personal-chest-instance-read-factories.mjs';
import {createCheatSheetGlossary} from './personal-player-cheat-glossary.mjs';
const c=instance.helpers,glossary=createCheatSheetGlossary();
export const BONUS_DISPLAY_CALLS=Object.freeze(['getPersonalBonusDisplayState','recordPersonalBonusDisplay']);
export function requireBonusStateRequest(value){const r=c.exact(c.copy(value),['bonusStateVersion','chestId']);if(r.bonusStateVersion!==1)c.fail('INVALID_BONUS_STATE_REQUEST');bonus.bonusControlKey({uid:'validation',chestId:r.chestId});return c.freeze(r);}
export function requirePurchasedBonusTerm(hintState,request){
 const hint=hintState?.revealedHints?.find(h=>h.id===request.hintId);
 if(!hint||!['de','en'].some(language=>typeof hint.textByLanguage?.[language]==='string'&&glossary.terms({hintId:hint.id,text:hint.textByLanguage[language],language}).some(term=>term.id===request.termId)))c.fail('BONUS_PURCHASED_TERM_REQUIRED');
}
export function bonusDisplayState(uid,chestId,snapshot,control,startDigest){
 c.uid(uid);const active=snapshot?.chest?.chestId===chestId&&snapshot.chest.status==='ACTIVE';
 const row=control===null?null:bonus.requireBonusControl(control,{uid,chestId,...(active?{startDigest}:{})});
 return requireBonusDisplayResponse('getPersonalBonusDisplayState',{bonusStateVersion:1,uid,chestId,startDigest:active?startDigest:null,revision:row?.revision??0,state:!active?'CLOSED':!row?'UNTRACKED':row.used?'USED':row.uncertain||row.pendingDisplay?'UNCERTAIN':'ELIGIBLE'},uid,{bonusStateVersion:1,chestId});
}
// Old versions could reserve two retired whole-rule explanations. Only a strictly
// existing matching display may finish/replay; all fresh opens use current terms.
function isBoundRetiredDisplay(control,request){
 const ids=request.termId==='fixed_digit_rule'?['T1-DIGIT-02','T1-DIGIT-03','T1-DIGIT-04','T1-DIGIT-05','T1-DIGIT-07','T1-DIGIT-08','T1-DIGIT-09']:request.termId==='two_distinct_primes'?['T1-12']:[];
 if(!ids.includes(request.hintId)||!control)return false;
 return [control.pendingDisplay,control.lastDisplay?.display].some(old=>old&&['displayId','actorId','hintId','termId'].every(key=>old[key]===request[key]));
}
export function preparePersonalBonusDisplay(uid,request,{snapshot,control,startDigest}){
 const r=bonus.requireBonusDisplayRequest(request),plan=bonus.prepareBonusDisplay(control,uid,r);
 if(plan.changed||r.phase==='RESERVE'){
  if(snapshot?.chest?.chestId!==r.chestId||snapshot.chest.status!=='ACTIVE'||startDigest!==r.startDigest)c.fail('BONUS_CHEST_CLOSED');
  const boundRetired=isBoundRetiredDisplay(control,r);
  if(boundRetired){if(!snapshot.chest.hintState?.revealedHints?.some(h=>h.id===r.hintId))c.fail('BONUS_PURCHASED_TERM_REQUIRED');}
  else requirePurchasedBonusTerm(snapshot.chest.hintState,r);
 }
 return c.freeze({...plan,response:requireBonusDisplayResponse('recordPersonalBonusDisplay',{bonusDisplayResultVersion:1,uid,chestId:r.chestId,requestId:r.requestId,requestDigest:c.digest(r),state:plan.state,revision:plan.control?.revision??0},uid,r)});
}
export function requireBonusDisplayResponse(name,value,uid,request){
 const r=c.copy(value);c.uid(uid);
 if(name==='getPersonalBonusDisplayState'){
  c.exact(r,['bonusStateVersion','uid','chestId','startDigest','revision','state']);requireBonusStateRequest(request);
  if(r.bonusStateVersion!==1||r.chestId!==request.chestId||!['CLOSED','UNTRACKED','USED','UNCERTAIN','ELIGIBLE'].includes(r.state)||(r.state==='CLOSED'?r.startDigest!==null:typeof r.startDigest!=='string'||!/^[a-f0-9]{64}$/.test(r.startDigest)))c.fail('INVALID_BONUS_STATE');
 }else if(name==='recordPersonalBonusDisplay'){
  c.exact(r,['bonusDisplayResultVersion','uid','chestId','requestId','requestDigest','state','revision']);const q=bonus.requireBonusDisplayRequest(request);
  if(r.bonusDisplayResultVersion!==1||r.chestId!==q.chestId||r.requestId!==q.requestId||r.requestDigest!==c.digest(q)||!['RESERVED','USED','CANCELLED','UNCONFIRMED','UNTRACKED'].includes(r.state))c.fail('INVALID_BONUS_DISPLAY_RESPONSE');
 }else c.fail('UNKNOWN_BONUS_DISPLAY_CALL');
 if(r.uid!==uid||!Number.isSafeInteger(r.revision)||r.revision<0)c.fail('BONUS_DISPLAY_OWNER_BINDING');return c.freeze(r);
}

// Reserve before paint; unresolved transport can only remove the extra, never block paid play.
export function createBonusExplanationOpener({uid,state,record,actorId}){
 c.uid(uid);c.id(actorId);if(typeof state!=='function'||typeof record!=='function')c.fail('INVALID_BONUS_DISPLAY_PORT');
 return async function open({chestId,hintId,termId,show,isCurrent}){
  if(typeof show!=='function'||typeof isCurrent!=='function')c.fail('INVALID_BONUS_DISPLAY_PORT');
  if(!isCurrent())return false;
  const q={bonusStateVersion:1,chestId},current=requireBonusDisplayResponse('getPersonalBonusDisplayState',await state(q),uid,q);if(!isCurrent()||current.state==='CLOSED')return false;
  const base={bonusDisplayVersion:1,phase:'RESERVE',displayId:crypto.randomUUID().replaceAll('-',''),actorId,chestId,startDigest:current.startDigest,expectedRevision:Math.max(1,current.revision),hintId,termId},reserve=bonus.makeBonusDisplayRequest(uid,base);
  const reserved=requireBonusDisplayResponse('recordPersonalBonusDisplay',await record(reserve),uid,reserve);
  const finish=phase=>{const r=bonus.makeBonusDisplayRequest(uid,{...reserve,phase,expectedRevision:Math.max(1,reserved.revision)});return Promise.resolve().then(()=>record(r)).then(v=>requireBonusDisplayResponse('recordPersonalBonusDisplay',v,uid,r));};
  if(!['RESERVED','USED','UNTRACKED'].includes(reserved.state))return false;
  if(!isCurrent()){if(reserved.state==='RESERVED')void finish('CANCEL').catch(()=>{});return false;}
  let shown;try{shown=show();}finally{if(reserved.state==='RESERVED'&&(shown===true||shown===false))void finish(shown?'SHOWN':'CANCEL').catch(()=>{});}
  return shown;
 };
}
