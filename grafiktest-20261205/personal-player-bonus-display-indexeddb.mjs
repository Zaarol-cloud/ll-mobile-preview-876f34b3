import * as bonus from './personal-player-surprise-contract.mjs';
import * as display from './personal-player-bonus-display.mjs';
import {instance,records} from './personal-chest-instance-read-factories.mjs';
const c=instance.helpers;
// Zero-cost metadata only. Every write shares a transaction with the active-chest witnesses.
export function createBonusDisplayAdapter({uid,databaseName,indexedDB:idb=globalThis.indexedDB}={}){
 c.uid(uid);if(typeof databaseName!=='string'||!/^lockloot-d203c2-[A-Za-z0-9_-]{1,100}$/.test(databaseName)||!idb?.open||typeof idb.databases!=='function')c.fail('ISOLATED_EXISTING_DATABASE_REQUIRED');let opened,closed=false;
 const check=o=>{if(closed)c.fail('BONUS_DISPLAY_CLOSED');if(o?.signal?.aborted||o?.isCurrent&&!o.isCurrent())c.fail('BONUS_DISPLAY_ABORTED');};
 async function open(){if(opened)return opened;opened=(async()=>{if(!(await idb.databases()).some(x=>x.name===databaseName))c.fail('DATABASE_NOT_FOUND');return new Promise((ok,no)=>{const q=idb.open(databaseName);q.onupgradeneeded=()=>q.transaction.abort();q.onerror=()=>no(q.error);q.onblocked=()=>no(Error('DB_BLOCKED'));q.onsuccess=()=>{const db=q.result;try{if(closed||db.version!==1||db.objectStoreNames.length!==1||!db.objectStoreNames.contains('documents'))c.fail('DB_SCHEMA_MISMATCH');const s=db.transaction('documents').objectStore('documents');if(s.keyPath!=='key'||s.autoIncrement||s.indexNames.length)c.fail('DB_SCHEMA_MISMATCH');db.onversionchange=()=>{closed=true;db.close();};ok(db);}catch(e){db.close();no(e);}};});})();return opened;}
 async function run(value,mutate,o={}){check(o);const request=mutate?bonus.requireBonusDisplayRequest(value):display.requireBonusStateRequest(value),db=await open();check(o);return new Promise((ok,no)=>{let tx,result,failure;const abort=e=>{failure||=e;try{tx.abort();}catch{}},onAbort=()=>abort(Object.assign(Error('BONUS_DISPLAY_ABORTED'),{code:'BONUS_DISPLAY_ABORTED'}));try{
  tx=db.transaction('documents',mutate?'readwrite':'readonly');const s=tx.objectStore('documents');tx.onerror=()=>{};tx.onabort=()=>{o.signal?.removeEventListener('abort',onAbort);no(failure||tx.error||Error('TRANSACTION_ABORTED'));};tx.oncomplete=()=>{o.signal?.removeEventListener('abort',onAbort);try{check(o);ok(result);}catch(e){no(e);}};o.signal?.addEventListener('abort',onAbort,{once:true});check(o);
  const docs={head:null,identity:null,player:null,chest:null,start:null};let control=null,remaining=4;
  function raw(key,done){const q=s.get(key);q.onsuccess=()=>{if(failure)return;try{check(o);done(q.result);}catch(e){abort(e);}};}
  function get(kind,id,name,done){const ref={uid,kind,id},key=c.canonical(ref);raw(key,row=>{if(row!==undefined){c.exact(row,['key','document']);if(row.key!==key)c.fail('STORED_KEY_MISMATCH');docs[name]=records.document(row.document,ref);}done();});}
  function initial(){if(--remaining)return;if(docs.head?.data.activeChestId){get('CHEST',docs.head.data.activeChestId,'chest',()=>{if(!docs.chest)c.fail('MISSING_ACTIVE_CHEST');get('REQUEST',docs.chest.data.start.requestId,'start',finish);});}else finish();}
  function finish(){const snapshot=records.requireActiveReadSet({uid,...docs}),startDigest=docs.start?c.digest(docs.start):null;
   if(!mutate)result=display.bonusDisplayState(uid,request.chestId,snapshot,control,startDigest);else{const plan=display.preparePersonalBonusDisplay(uid,request,{snapshot,control,startDigest});if(plan.changed)s.put(plan.control);result=plan.response;}}
  for(const [kind,name]of [['HEAD','head'],['LOCAL_IDENTITY','identity'],['PLAYER','player']])get(kind,'current',name,initial);
  raw(bonus.bonusControlKey({uid,chestId:request.chestId}),row=>{control=row===undefined?null:bonus.requireBonusControl(row,{uid,chestId:request.chestId});initial();});
 }catch(e){if(tx)abort(e);else no(e);}});}
 return Object.freeze({state:(q,o)=>run(q,false,o),record:(q,o)=>run(q,true,o),async close(){closed=true;if(opened)try{(await opened).close();}catch{}}});
}
