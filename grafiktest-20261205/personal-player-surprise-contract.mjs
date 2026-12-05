import {instance} from './personal-chest-instance-read-factories.mjs';
const c=instance.helpers;
export const BONUS_POLICY_VERSION=1;
const profiles=new Set(['VERY_EASY','EASY','NORMAL','HARD','VERY_HARD']);
const fail=c.fail;
const integer=(n,min=0)=>{if(!Number.isSafeInteger(n)||n<min)fail('INVALID_BONUS_NUMBER');return n;};
// Called only with the verified frozen chest selection, never an RPC-supplied factor.
export function calculateSurpriseReward(value){
 const r=c.exact(c.copy(value),['codeLength','profileId','factor']);if(![8,10,12].includes(r.codeLength)||!profiles.has(r.profileId))fail('INVALID_BONUS_SELECTION');integer(r.factor,1);
 const multiplier={8:1,10:2,12:3}[r.codeLength],boosters={p5:0,p10:0,p25:0};let cookies=0,lockpicks=0;
 if(r.profileId==='VERY_EASY')cookies=lockpicks=multiplier;
 else if(r.profileId==='EASY')cookies=lockpicks=2*multiplier;
 else boosters[{NORMAL:'p5',HARD:'p10',VERY_HARD:'p25'}[r.profileId]]=multiplier;
 return c.freeze({surpriseRewardVersion:1,reason:'NO_CHEAT_SHEET',cookies,lockpicks,points:r.factor,boosters});
}
export function requireSurpriseReward(value){const r=c.exact(c.copy(value),['surpriseRewardVersion','reason','cookies','lockpicks','points','boosters']);if(r.surpriseRewardVersion!==1||r.reason!=='NO_CHEAT_SHEET')fail('INVALID_BONUS_REWARD');integer(r.cookies);integer(r.lockpicks);integer(r.points,1);const b=c.exact(r.boosters,['p5','p10','p25']);for(const n of Object.values(b))integer(n);if(r.cookies!==r.lockpicks||r.cookies>6||Object.values(b).some(n=>n>3)||Object.values(b).filter(n=>n>0).length>1||r.cookies>0&&Object.values(b).some(n=>n>0)||r.cookies===0&&!Object.values(b).some(n=>n>0))fail('INVALID_BONUS_REWARD');return c.freeze(r);}
// Same strict v4-UUID format as the existing treasure contract; no treasure implementation import.
const requireChestId=value=>{if(typeof value==='string'&&value.startsWith('hunt_')){if(!/^hunt_[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(value))fail('INVALID_TREASURE_CHEST_ID');return value;}return c.id(value,true);};
export const bonusControlKey=({uid,chestId})=>c.canonical({uid:c.uid(uid),kind:'BONUS_CONTROL',id:requireChestId(chestId)});
const digest=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
function display(value){if(value===null)return null;const r=c.exact(value,['displayId','actorId','hintId','termId','fingerprint']);c.id(r.displayId);c.id(r.actorId);if(typeof r.hintId!=='string'||!/^T[1-5]-(?:[A-Z]+-)?\d{2}$/.test(r.hintId)||typeof r.termId!=='string'||!/^[_a-z][_a-z0-9]{0,63}$/.test(r.termId)||!digest(r.fingerprint))fail('INVALID_BONUS_DISPLAY');return r;}
export function requireBonusControl(value,expected={}){
 const r=c.exact(c.copy(value),['key','bonusControlVersion','uid','chestId','startDigest','revision','used','uncertain','pendingDisplay','lastDisplay','settlement']);c.uid(r.uid);requireChestId(r.chestId);if(r.key!==bonusControlKey(r)||r.bonusControlVersion!==1||!digest(r.startDigest)||typeof r.used!=='boolean'||typeof r.uncertain!=='boolean')fail('INVALID_BONUS_CONTROL');integer(r.revision,1);display(r.pendingDisplay);
 if(r.lastDisplay!==null){c.exact(r.lastDisplay,['display','outcome']);if(r.lastDisplay.display===null)fail('INVALID_BONUS_DISPLAY');display(r.lastDisplay.display);if(!['SHOWN','CANCELLED','UNCONFIRMED'].includes(r.lastDisplay.outcome))fail('INVALID_BONUS_DISPLAY');}
 if(r.used&&(r.pendingDisplay!==null||r.lastDisplay?.outcome!=='SHOWN')||!r.used&&r.lastDisplay?.outcome==='SHOWN')fail('INVALID_BONUS_CONTROL');
 if(r.settlement!==null){c.exact(r.settlement,['actionId','reward']);c.id(r.settlement.actionId);if(r.pendingDisplay!==null)fail('UNRESOLVED_BONUS_DISPLAY');if(r.settlement.reward!==null)requireSurpriseReward(r.settlement.reward);if(r.used&&r.settlement.reward!==null)fail('USED_BONUS_REWARD');if((r.uncertain||r.lastDisplay?.outcome==='UNCONFIRMED')&&r.settlement.reward!==null)fail('UNCONFIRMED_BONUS_REWARD');}
 if(r.lastDisplay?.outcome==='UNCONFIRMED'&&(!r.uncertain||r.used))fail('INVALID_UNCONFIRMED_DISPLAY');
 for(const k of ['uid','chestId','startDigest'])if(Object.hasOwn(expected,k)&&r[k]!==expected[k])fail('BONUS_CONTROL_BINDING');return c.freeze(r);
}
export function makeBonusControl({uid,chestId,startDigest}){return requireBonusControl({key:bonusControlKey({uid,chestId}),bonusControlVersion:1,uid,chestId,startDigest,revision:1,used:false,uncertain:false,pendingDisplay:null,lastDisplay:null,settlement:null});}
export function prepareBonusSettlement(control,{uid,chestId,startDigest,actionId,selection}){
 if(control===null)return c.freeze({control:null,reward:null});const before=requireBonusControl(control,{uid,chestId,startDigest});c.id(actionId);if(before.settlement!==null){if(before.settlement.actionId!==actionId)fail('BONUS_ALREADY_SETTLED');return c.freeze({control:before,reward:before.settlement.reward});}const unconfirmed=before.pendingDisplay!==null,reward=before.used||before.uncertain||unconfirmed?null:calculateSurpriseReward(selection);return c.freeze({control:requireBonusControl({...c.copy(before),revision:integer(before.revision+1,1),pendingDisplay:null,uncertain:before.uncertain||unconfirmed,lastDisplay:unconfirmed?{display:before.pendingDisplay,outcome:'UNCONFIRMED'}:before.lastDisplay,settlement:{actionId,reward}}),reward});
}

export function requireBonusDisplayRequest(value){
 const r=c.exact(c.copy(value),['bonusDisplayVersion','phase','requestId','displayId','actorId','chestId','startDigest','expectedRevision','hintId','termId']);if(r.bonusDisplayVersion!==1||!['RESERVE','SHOWN','CANCEL'].includes(r.phase))fail('INVALID_BONUS_DISPLAY_REQUEST');c.id(r.requestId);requireChestId(r.chestId);integer(r.expectedRevision,1);if(!digest(r.startDigest))fail('INVALID_BONUS_DISPLAY_REQUEST');display({displayId:r.displayId,actorId:r.actorId,hintId:r.hintId,termId:r.termId,fingerprint:'0'.repeat(64)});return c.freeze(r);
}
export function bonusDisplayRequestId(uid,value){c.uid(uid);const r=c.copy(requireBonusDisplayRequest(value));delete r.requestId;return c.digest({domain:'lockloot/bonus-display-request/v1',uid,request:r});}
export function makeBonusDisplayRequest(uid,value){c.uid(uid);const raw=c.copy(value);delete raw.requestId;const r=requireBonusDisplayRequest({...raw,requestId:'pending'}),requestId=bonusDisplayRequestId(uid,r);return requireBonusDisplayRequest({...raw,requestId});}
function displayBinding(uid,r){return {displayId:r.displayId,actorId:r.actorId,hintId:r.hintId,termId:r.termId,fingerprint:c.digest({uid,chestId:r.chestId,startDigest:r.startDigest,displayId:r.displayId,actorId:r.actorId,hintId:r.hintId,termId:r.termId})};}
// Reservation is not usage. User decision: unresolved display permits ordinary play, never an unproved bonus.
export function assertBonusAttemptReady(control){if(control!==null)requireBonusControl(control);}
export function prepareBonusDisplay(control,uid,value){
 c.uid(uid);const r=requireBonusDisplayRequest(value);if(r.requestId!==bonusDisplayRequestId(uid,r))fail('BONUS_REQUEST_ID_BINDING');const binding=displayBinding(uid,r);
 const receipt={bonusDisplayReceiptVersion:1,uid,chestId:r.chestId,requestId:r.requestId,displayId:r.displayId,phase:r.phase,requestDigest:c.digest(r)};
 if(control===null)return c.freeze({control:null,changed:false,receipt,state:'UNTRACKED'});
 const before=requireBonusControl(control,{uid,chestId:r.chestId,startDigest:r.startDigest}),same=d=>{if(d?.displayId!==r.displayId)return false;if(c.canonical(d)!==c.canonical(binding))fail('REQUEST_REUSED');return true;};
 const current=before.pendingDisplay,previous=before.lastDisplay;
 const result=(next,changed,state)=>c.freeze({control:next,changed,receipt,state});
 if(previous&&same(previous.display))return result(before,false,({SHOWN:'USED',CANCELLED:'CANCELLED',UNCONFIRMED:'UNCONFIRMED'})[previous.outcome]);
 if(before.settlement!==null){if(before.uncertain)return result(before,false,'UNCONFIRMED');fail('BONUS_CHEST_CLOSED');}
 if(before.used)return result(before,false,'USED');
 const matching=current?same(current):false;if(current&&!matching&&r.phase!=='RESERVE'){if(before.uncertain)return result(before,false,'UNCONFIRMED');fail('BONUS_DISPLAY_PENDING');}
 if(r.phase==='RESERVE'&&matching)return result(before,false,'RESERVED');
 if(r.expectedRevision!==before.revision)fail('BONUS_CONTROL_CONFLICT');
 if(r.phase==='RESERVE'){const next=requireBonusControl({...c.copy(before),revision:integer(before.revision+1,1),uncertain:before.uncertain||!!current,lastDisplay:current?{display:current,outcome:'UNCONFIRMED'}:before.lastDisplay,pendingDisplay:binding});return result(next,true,'RESERVED');}
 if(!current)fail('BONUS_RESERVATION_REQUIRED');
 const outcome=r.phase==='SHOWN'?'SHOWN':'CANCELLED',next=requireBonusControl({...c.copy(before),revision:integer(before.revision+1,1),used:outcome==='SHOWN',pendingDisplay:null,lastDisplay:{display:binding,outcome}});return result(next,true,outcome==='SHOWN'?'USED':'CANCELLED');
}

export const bonusAssetsKey=uid=>c.canonical({uid:c.uid(uid),kind:'BONUS_ASSETS',id:'current'});
export function requireBonusAssets(value,uid){const r=c.exact(c.copy(value),['key','bonusAssetsVersion','uid','revision','boosters','lastAward']);if(r.key!==bonusAssetsKey(r.uid)||r.bonusAssetsVersion!==1||uid!==undefined&&r.uid!==uid)fail('BONUS_ASSETS_BINDING');integer(r.revision,1);const b=c.exact(r.boosters,['p5','p10','p25']);for(const n of Object.values(b))integer(n);const a=c.exact(r.lastAward,['chestId','actionId','rewardDigest']);requireChestId(a.chestId);c.id(a.actionId);if(!digest(a.rewardDigest))fail('INVALID_BONUS_ASSETS');return c.freeze(r);}
// Calendar inventory is separate; these assets contain only verified chest bonuses.
export function prepareBonusAssets(before,{uid,chestId,actionId,reward}){c.uid(uid);requireChestId(chestId);c.id(actionId);const old=before===null?null:requireBonusAssets(before,uid);if(reward===null)return old;const r=requireSurpriseReward(reward);if(!Object.values(r.boosters).some(n=>n>0))return old;return requireBonusAssets({key:bonusAssetsKey(uid),bonusAssetsVersion:1,uid,revision:integer((old?.revision??0)+1,1),boosters:Object.fromEntries(['p5','p10','p25'].map(k=>[k,integer((old?.boosters[k]??0)+r.boosters[k])])),lastAward:{chestId,actionId,rewardDigest:c.digest(r)}},uid);}

export function bonusControlForStart(plan){if(!plan||!Array.isArray(plan.writes))fail('INVALID_BONUS_START');if(plan.writes.length===0)return null;if(plan.writes.length!==3)fail('INVALID_BONUS_START');const head=plan.writes.find(w=>w.ref?.kind==='HEAD'),chest=plan.writes.find(w=>w.ref?.kind==='CHEST'),start=plan.writes.find(w=>w.ref?.kind==='REQUEST');if(!head||!chest||!start||chest.operation!=='INSERT'||start.operation!=='INSERT'||head.document.data.activeChestId!==chest.document.id||start.document.data.kind!=='START'||start.document.data.chestId!==chest.document.id||chest.document.data.start.requestId!==start.document.id||[head,chest,start].some(w=>w.ref.uid!==plan.uid||w.document.uid!==plan.uid))fail('INVALID_BONUS_START');return makeBonusControl({uid:plan.uid,chestId:chest.document.id,startDigest:c.digest(start.document)});}
export function bonusStartReceipt(plan,receipt){const row=bonusControlForStart(plan);if(!row)fail('BONUS_START_REQUIRED');const r=c.exact(c.copy(receipt),['receiptVersion','status','uid','deltaDigest','headRevision']);if(r.receiptVersion!==1||r.status!=='COMMITTED'||r.uid!==plan.uid||r.deltaDigest!==plan.deltaDigest||r.headRevision!==plan.resultingHeadRevision)fail('BONUS_START_RECEIPT');return c.freeze({...r,receiptVersion:2,bonusPolicyVersion:1,bonusControlDigest:c.digest(row)});}
export function requireBonusStartReceipt(plan,receipt){const row=bonusControlForStart(plan),r=c.exact(c.copy(receipt),['receiptVersion','status','uid','deltaDigest','headRevision','bonusPolicyVersion','bonusControlDigest']);if(!row||r.receiptVersion!==2||r.bonusPolicyVersion!==1||r.bonusControlDigest!==c.digest(row)||r.status!=='COMMITTED'||r.uid!==plan.uid||r.deltaDigest!==plan.deltaDigest||r.headRevision!==plan.resultingHeadRevision)fail('BONUS_START_RECEIPT');delete r.bonusPolicyVersion;delete r.bonusControlDigest;r.receiptVersion=1;return c.freeze(r);}

// Bounded technical account export: current/recent own controls, never private fingerprints.
export function requireBonusAccountState(value,uid){
 const r=c.exact(c.copy(value),['bonusAccountVersion','uid','assets','chests']);c.uid(uid);if(r.bonusAccountVersion!==1||r.uid!==uid||!Array.isArray(r.chests)||r.chests.length>4)c.fail('INVALID_BONUS_ACCOUNT_STATE');
 if(r.assets!==null){c.exact(r.assets,['revision','boosters']);integer(r.assets.revision,1);c.exact(r.assets.boosters,['p5','p10','p25']);for(const n of Object.values(r.assets.boosters))integer(n);}
 const ids=new Set();for(const row of r.chests){c.exact(row,['chestId','used','uncertain','displayPending','settled','reward']);requireChestId(row.chestId);if(ids.has(row.chestId))c.fail('DUPLICATE_BONUS_ACCOUNT_CHEST');ids.add(row.chestId);for(const key of ['used','uncertain','displayPending','settled'])if(typeof row[key]!=='boolean')c.fail('INVALID_BONUS_ACCOUNT_STATE');if(row.settled&&row.displayPending||row.used&&row.displayPending)c.fail('INVALID_BONUS_ACCOUNT_STATE');if(row.reward!==null){requireSurpriseReward(row.reward);if(!row.settled||row.used||row.uncertain||row.displayPending)c.fail('INVALID_BONUS_ACCOUNT_STATE');}}
 return c.freeze(r);
}
