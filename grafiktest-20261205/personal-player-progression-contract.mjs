import * as attempts from './personal-player-v3-attempt-contract.mjs';
import {instance,records} from './personal-chest-instance-read-factories.mjs';
const c=instance.helpers;
const profiles=['VERY_EASY','EASY','NORMAL','HARD','VERY_HARD'];
const grants=['length12','hard','veryHard','packages7','packages6','packages5'];
const facts=new WeakSet();
const fail=c.fail;
const integer=(n,min=0)=>{if(!Number.isSafeInteger(n)||n<min)fail('INVALID_PROGRESSION_NUMBER');return n;};
export const progressionKey=uid=>c.canonical({uid:c.uid(uid),kind:'PROGRESSION',id:'current'});
function requireSelection(value){const s=c.exact(c.copy(value),['modeId','codeLength','profileId','packageCount']);if(!['PERSONAL','CREW','TREASURE'].includes(s.modeId)||![8,10,12].includes(s.codeLength)||!profiles.includes(s.profileId)||!Number.isSafeInteger(s.packageCount)||s.packageCount<5||s.packageCount>10)fail('INVALID_PROGRESSION_SELECTION');return c.freeze(s);}
function proofReference(value,uid){const p=c.exact(value,['uid','chestId','actionId','actionDigest','selection']);if(p.uid!==uid)fail('PROGRESSION_OWNER_BINDING');c.id(p.actionId);if(typeof p.actionDigest!=='string'||!/^[a-f0-9]{64}$/.test(p.actionDigest))fail('INVALID_PROGRESSION_PROOF');requireSelection(p.selection);if(p.selection.modeId==='TREASURE'){if(!/^hunt_[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(p.chestId))fail('INVALID_PROGRESSION_CHEST');}else c.id(p.chestId,true);return p;}
function qualifies(name,s){return name==='length12'?s.codeLength===10:name==='hard'?s.profileId==='NORMAL':name==='veryHard'?s.profileId==='HARD':s.packageCount===({packages7:8,packages6:7,packages5:6})[name];}
export function requireProgressionControl(value,uid){
 const r=c.exact(c.copy(value),['key','progressionVersion','uid','revision','grants','migration']);c.uid(uid);if(r.key!==progressionKey(uid)||r.progressionVersion!==1||r.uid!==uid)fail('PROGRESSION_OWNER_BINDING');integer(r.revision,1);c.exact(r.grants,grants);
 for(const name of grants)if(r.grants[name]!==null){const p=proofReference(r.grants[name],uid);if(!qualifies(name,p.selection))fail('PROGRESSION_GRANT_MISMATCH');}
 c.exact(r.migration,['personal','treasure']);for(const name of ['personal','treasure']){const m=c.exact(r.migration[name],['afterId','done','unverifiedWins']);if(m.afterId!==null)c.id(m.afterId);integer(m.unverifiedWins);if(typeof m.done!=='boolean')fail('INVALID_PROGRESSION_MIGRATION');}
 return c.freeze(r);
}
export function initialProgression(uid){c.uid(uid);return requireProgressionControl({key:progressionKey(uid),progressionVersion:1,uid,revision:1,grants:Object.fromEntries(grants.map(k=>[k,null])),migration:{personal:{afterId:null,done:false,unverifiedWins:0},treasure:{afterId:null,done:false,unverifiedWins:0}}},uid);}
// Capability issued only after full existing own ACTION/ARCHIVE/START/END proof verification.
export async function verifyPersonalProgressWin(value,options={}){
 const raw=c.exact(value,['uid','identity','action','archive','start','end']),uid=c.uid(raw.uid),proof=await attempts.verifySuccessfulAttemptProof({uid,identity:raw.identity,action:raw.action},options);
 if(c.canonical(raw.archive)!==c.canonical(proof.closed[2])||c.canonical(raw.end)!==c.canonical(proof.closed[3])||c.canonical(raw.start)!==c.canonical(proof.start))fail('PROGRESSION_CLOSURE_BINDING');
 records.requireClosedReadSet({uid,head:proof.closed[0],identity:raw.identity,archive:raw.archive,start:raw.start,end:raw.end});
 const selected=raw.action.data.beforeChest.data.record.selection;
 // A legacy counter or a pre-selection/rank-only record cannot invent a modern prerequisite.
 if(!selected||![8,10,12].includes(selected.codeLength)||!profiles.includes(selected.profileId)||!Number.isSafeInteger(selected.packageCount))return null;
 const fact=c.freeze({uid,chestId:proof.request.chestId,actionId:proof.request.requestId,actionDigest:c.digest(raw.action),selection:requireSelection({modeId:selected.modeId,codeLength:selected.codeLength,profileId:selected.profileId,packageCount:selected.packageCount})});facts.add(fact);return fact;
}
// Server-only treasure verifier must validate private common/member/action bindings
// before issuing a capability through this closure. No RPC accepts this factory.
export function createTreasureProgressVerifier({verify}){
 if(typeof verify!=='function')fail('INVALID_TREASURE_PROGRESSION_VERIFIER');
 return async function(value){const raw=c.freeze(c.copy(value)),uid=c.uid(raw.uid),fact=proofReference(c.copy(await verify(raw)),uid);if(fact.selection.modeId!=='TREASURE')fail('TREASURE_PROGRESSION_PROOF_REQUIRED');const frozen=c.freeze(fact);facts.add(frozen);return frozen;};
}
export function applyProgressWin(value,fact){
 if(!fact||!facts.has(fact))fail('VERIFIED_PROGRESSION_WIN_REQUIRED');const uid=fact.uid,before=value===null?initialProgression(uid):requireProgressionControl(value,uid),next=c.copy(before);let changed=value===null;
 for(const name of grants)if(next.grants[name]===null&&qualifies(name,fact.selection)){next.grants[name]=c.copy(fact);changed=true;}
 if(!changed)return c.freeze({control:before,changed:false});if(value!==null)next.revision=integer(next.revision+1,1);return c.freeze({control:requireProgressionControl(next,uid),changed:true});
}
export function advanceProgressMigration(value,{uid,kind,afterId,done,unverifiedWins=0}){
 if(!['personal','treasure'].includes(kind)||typeof done!=='boolean'||afterId!==null&&typeof afterId!=='string')fail('INVALID_PROGRESSION_MIGRATION');const before=value===null?initialProgression(uid):requireProgressionControl(value,uid),next=c.copy(before);if(afterId!==null)c.id(afterId);
 const previous=before.migration[kind];if(previous.done&&(!done||afterId!==previous.afterId)||previous.afterId!==null&&(afterId===null||afterId<previous.afterId))fail('PROGRESSION_CURSOR_REGRESSION');integer(unverifiedWins);next.migration[kind]={afterId,done,unverifiedWins:integer(previous.unverifiedWins+unverifiedWins)};if(c.canonical(next)===c.canonical(before))return c.freeze({control:before,changed:value===null});if(value!==null)next.revision=integer(next.revision+1,1);return c.freeze({control:requireProgressionControl(next,uid),changed:true});
}
export function progressionState(value,uid){const p=value===null?initialProgression(uid):requireProgressionControl(value,uid),g=p.grants;return c.freeze({progressionStateVersion:1,uid,revision:value===null?0:p.revision,available:{lengths:[8,10,...(g.length12?[12]:[])],profiles:profiles.filter(k=>!['HARD','VERY_HARD'].includes(k)||(k==='HARD'?g.hard:g.veryHard)!==null),packages:[10,9,8,...(g.packages7?[7]:[]),...(g.packages6?[6]:[]),...(g.packages5?[5]:[])]},historyComplete:p.migration.personal.done&&p.migration.treasure.done,unverifiedWins:integer(p.migration.personal.unverifiedWins+p.migration.treasure.unverifiedWins)});}
export function requireProgressionState(value,uid){const r=c.exact(c.copy(value),['progressionStateVersion','uid','revision','available','historyComplete','unverifiedWins']);c.uid(uid);integer(r.revision);integer(r.unverifiedWins);if(r.progressionStateVersion!==1||r.uid!==uid||typeof r.historyComplete!=='boolean')fail('INVALID_PROGRESSION_STATE');const a=c.exact(r.available,['lengths','profiles','packages']);for(const [name,allowed,required]of [['lengths',[8,10,12],[8,10]],['profiles',profiles,profiles.slice(0,3)],['packages',[10,9,8,7,6,5],[10,9,8]]]){if(!Array.isArray(a[name])||a[name].some(v=>!allowed.includes(v))||required.some(v=>!a[name].includes(v))||c.canonical(a[name])!==c.canonical(allowed.filter(v=>a[name].includes(v))))fail('INVALID_PROGRESSION_STATE');}return c.freeze(r);}
export function assertProgressSelection(value,uid,selection){const state=progressionState(value,uid),s=requireSelection(selection);if(!state.available.lengths.includes(s.codeLength)||!state.available.profiles.includes(s.profileId)||!state.available.packages.includes(s.packageCount))fail('SELECTION_NOT_UNLOCKED');return s;}

// One physical control revision for a bounded page or one new committed victory.
export function prepareProgressUpdate(value,{uid,wins=[],scan=null}){
 c.uid(uid);if(!Array.isArray(wins)||wins.length>32)fail('PROGRESSION_PAGE_LIMIT');const before=value===null?null:requireProgressionControl(value,uid);let next=before??initialProgression(uid);
 for(const fact of wins){if(!fact||fact.uid!==uid)fail('PROGRESSION_OWNER_BINDING');next=applyProgressWin(next,fact).control;}
 if(scan!==null)next=advanceProgressMigration(next,{...scan,uid}).control;
 const changed=before===null||c.canonical({...before,revision:0})!==c.canonical({...next,revision:0});
 return c.freeze({changed,control:changed?requireProgressionControl({...c.copy(next),revision:before?integer(before.revision+1,1):1},uid):before});
}

// Legacy pure validators report these exact stored-data errors without domain codes.
const legacyEvidenceErrors=new Set([
  "Gespeicherte Rangzuweisung ist unvollständig.",
  "Gespeicherter Rang-Snapshot ist ungültig.",
  "Gespeicherter Rang-Tiermix ist ungültig.",
  "Gespeicherter Rang-Tiermix widerspricht den Hinweisen.",
  "Gespeicherter unterer Rangmix ist unausgewogen.",
  "Gespeicherte Rangfreigabe oder T5-Fairness ist ungültig.",
  "Gespeicherte Rang-Paketplätze sind doppelt.",
  "Gespeicherter Metahinweisbeleg ist widersprüchlich.",
  "Gespeicherter T5-04-Rangbeleg ist ungültig.",
  "Gespeicherte T5-04-Texte oder Zeugen sind widersprüchlich.",
  "Gespeicherte Profilzuweisung ist unvollständig.",
  "Gespeicherter Profil-Tiermix ist ungültig.",
  "Gespeicherter Profil-Tiermix widerspricht den Hinweisen.",
  "Gespeicherter T5-04-Profilbeleg ist ungültig.",
  "Gespeicherter persönlicher Hinweissatz ist ungültig.",
  "Gespeicherte Paketstruktur ist ungültig.",
  "Gespeicherter Profilhinweis enthält private oder fremde Indexdaten.",
  "Gespeicherte Hinweisposition ist ungültig.",
  "Gespeichertes Hinweispaket ist unvollständig.",
  "Gespeicherte Paketplätze sind doppelt.",
  "Neue Paket-, Profil- oder Codelängenkonfiguration ist ungültig.",
  "T5-Gate ist ungültig.",
  "Archivkiste und Codelänge widersprechen sich.",
  "Generatorversion oder Codelänge ist ungültig.",
  "Code und Kistenlänge widersprechen sich."
]);
export function isProgressEvidenceFailure(error){return error instanceof Error&&(legacyEvidenceErrors.has(error.message)||error instanceof TypeError&&typeof error.code==='string'&&!/CRYPTO|ABORT|STALE/.test(error.code));}
export async function runProgressEvidence(check){try{return await check();}catch(error){if(!isProgressEvidenceFailure(error))throw error;throw Object.assign(new Error('PROGRESSION_EVIDENCE_UNVERIFIED'),{cause:error,unverifiedProgressEvidence:true});}}

export function assertProgressStart(value,uid,selection){try{return assertProgressSelection(value,uid,selection);}catch(error){if(error.code==='SELECTION_NOT_UNLOCKED'&&!progressionState(value,uid).historyComplete)fail('PROGRESSION_HISTORY_PENDING');throw error;}}
export async function preparePersonalProgressWin(value,{uid,identity=null,plan,start},options={}){if(!plan.writes.length||!attempts.successAction(plan.action))return null;const fact=await verifyPersonalProgressWin({uid,identity,action:plan.action,archive:plan.writes.find(d=>d.kind==='ARCHIVE'),start,end:plan.writes.find(d=>d.kind==='REQUEST')},options);return prepareProgressUpdate(value,{uid,wins:fact?[fact]:[]});}
