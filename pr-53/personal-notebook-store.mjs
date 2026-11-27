// Player-authored notes only. Never reads the solution or changes the wallet.
const ALL = 1023;
export function notebookKey({databaseName, uid, chestId, codeLength}) {
  if (![8,10,12].includes(codeLength) || [databaseName,uid,chestId].some(s => typeof s !== 'string' || !s || s.length > 256)) throw Error('INVALID_NOTEBOOK_OWNER');
  return 'lockloot.notebook.v1:' + JSON.stringify([databaseName,uid,chestId,codeLength]);
}
function validate(value, length) {
  return value && Object.keys(value).sort().join(',') === 'masks,selected,version' && value.version === 1 && Number.isInteger(value.selected) && value.selected >= 0 && value.selected < length && Array.isArray(value.masks) && value.masks.length === length && value.masks.every(n => Number.isInteger(n) && n >= 0 && n <= ALL);
}
export function createNotebookStore({storage = () => globalThis.localStorage} = {}) {
  const memory = new Map(), unsaved = new Set();
  function read(owner) {
    const key = notebookKey(owner), fallback = memory.get(key) || {version:1,selected:0,masks:Array(owner.codeLength).fill(ALL)};
    let value = fallback, warning = unsaved.has(key);
    try {
      const raw = storage().getItem(key);
      if (raw !== null && !unsaved.has(key)) { const parsed = JSON.parse(raw); if (!validate(parsed,owner.codeLength)) throw Error('INVALID_NOTES'); value = parsed; }
    } catch { warning = true; }
    memory.set(key, structuredClone(value));
    return {...structuredClone(value),warning};
  }
  function change(owner, update) {
    const {warning:previousWarning,...value} = read(owner);
    update(value);
    if (!validate(value,owner.codeLength)) throw Error('INVALID_NOTE_CHANGE');
    const key = notebookKey(owner); memory.set(key,structuredClone(value));
    let warning = false;
    try { storage().setItem(key,JSON.stringify(value)); unsaved.delete(key); } catch { warning = true; unsaved.add(key); }
    return {...structuredClone(value),warning};
  }
  function position(owner,index) { if (!Number.isInteger(index) || index < 0 || index >= owner.codeLength) throw Error('INVALID_NOTE_POSITION'); }
  return Object.freeze({read,
    select(owner,index) { position(owner,index); return change(owner,v => {v.selected=index;}); },
    toggle(owner,index,digit) { position(owner,index); if (!Number.isInteger(digit)||digit<0||digit>9) throw Error('INVALID_NOTE_DIGIT'); return change(owner,v => {v.selected=index;v.masks[index]^=1<<digit;}); },
    reset(owner,index) { position(owner,index); return change(owner,v => {v.masks[index]=ALL;}); }
  });
}
