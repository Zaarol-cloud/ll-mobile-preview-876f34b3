(() => {
  'use strict';
  const prefix = 'll-grafiktest-20261205:';
  const scoped = name => prefix + String(name);
  const unscoped = name => name.slice(prefix.length);
  const marker = '__lockLootGraphicsStorageReady';

  function storageFacade(storage) {
    const keys = () => Array.from({length: storage.length}, (_, index) => storage.key(index))
      .filter(key => key?.startsWith(prefix)).map(unscoped);
    const api = Object.create(null);
    Object.defineProperties(api, {
      length: {configurable: true, get: () => keys().length},
      key: {configurable: true, value: index => keys()[Number(index) >>> 0] ?? null},
      getItem: {configurable: true, value: name => storage.getItem(scoped(name))},
      setItem: {configurable: true, value: (name, value) => storage.setItem(scoped(name), value)},
      removeItem: {configurable: true, value: name => storage.removeItem(scoped(name))},
      clear: {configurable: true, value: () => keys().forEach(name => storage.removeItem(scoped(name)))},
      [Symbol.toStringTag]: {configurable: true, value: 'Storage'},
    });
    return new Proxy(api, {
      get(target, name, receiver) {
        if (typeof name !== 'string' || Reflect.has(target, name)) return Reflect.get(target, name, receiver);
        return api.getItem(name) ?? undefined;
      },
      set(target, name, value) {
        if (typeof name !== 'string' || Reflect.has(target, name)) return false;
        api.setItem(name, value);
        return true;
      },
      deleteProperty(target, name) {
        if (typeof name !== 'string' || Reflect.has(target, name)) return false;
        api.removeItem(name);
        return true;
      },
      has: (target, name) => Reflect.has(target, name) || (typeof name === 'string' && api.getItem(name) !== null),
      ownKeys: target => [...Reflect.ownKeys(target), ...keys().filter(name => !Reflect.has(target, name))],
      getOwnPropertyDescriptor(target, name) {
        const descriptor = Reflect.getOwnPropertyDescriptor(target, name);
        if (descriptor || typeof name !== 'string') return descriptor;
        const value = api.getItem(name);
        if (value !== null) return {value, enumerable: true, configurable: true, writable: true};
      },
      defineProperty: () => false,
      preventExtensions: () => false,
      setPrototypeOf: () => false,
    });
  }

  try {
    const nativeLocal = window.localStorage;
    const nativeSession = window.sessionStorage;
    const nativeIdb = window.indexedDB;
    const nativeLocks = navigator.locks;
    if (!nativeLocal || !nativeSession || typeof nativeIdb?.databases !== 'function' || typeof nativeLocks?.request !== 'function') {
      throw new Error('Required browser storage unavailable');
    }
    const localStorage = storageFacade(nativeLocal);
    const sessionStorage = storageFacade(nativeSession);
    const indexedDB = Object.freeze({
      open: (name, ...options) => nativeIdb.open(scoped(name), ...options),
      deleteDatabase: name => nativeIdb.deleteDatabase(scoped(name)),
      cmp: (...keys) => nativeIdb.cmp(...keys),
      async databases() {
        return (await nativeIdb.databases()).filter(db => db.name?.startsWith(prefix))
          .map(({name, version}) => ({name: unscoped(name), version}));
      },
    });
    const scopedLockList = locks => locks.filter(lock => lock.name.startsWith(prefix))
      .map(lock => ({...lock, name: unscoped(lock.name)}));
    const locks = Object.freeze({
      request: (name, ...options) => nativeLocks.request(scoped(name), ...options),
      async query() {
        const {held, pending} = await nativeLocks.query();
        return {held: scopedLockList(held), pending: scopedLockList(pending)};
      },
    });
    Object.defineProperties(window, {
      localStorage: {value: localStorage}, sessionStorage: {value: sessionStorage}, indexedDB: {value: indexedDB},
    });
    Object.defineProperty(navigator, 'locks', {value: locks});

    window.addEventListener('storage', event => {
      if (!event.isTrusted) return;
      event.stopImmediatePropagation();
      if (!event.key?.startsWith(prefix)) return;
      const {oldValue, newValue, url} = event;
      const translated = new StorageEvent('storage', {key: unscoped(event.key), oldValue, newValue, url});
      const area = event.storageArea === nativeLocal ? localStorage : sessionStorage;
      Object.defineProperty(translated, 'storageArea', {value: area});
      window.dispatchEvent(translated);
    }, {capture: true});
    Object.defineProperty(window, marker, {value: true});
  } catch (error) {
    console.error('Graphics preview storage could not be isolated.', error);
  }
})();
