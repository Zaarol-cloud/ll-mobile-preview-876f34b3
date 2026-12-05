
if (typeof gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded !== "undefined") {
  gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded = {};
gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.idToCallbackMap = new Map();


gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.userFunc0x1619ba0 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
const game = runtimeScene.getGame();
game.enableMetrics(false);
// Only the obsolete optional GDevelop analytics identifier; no gameplay keys.
let legacyIdRemoved = false;
try { localStorage.removeItem('GDJS-internal-player-uuid'); legacyIdRemoved = true; } catch (_) {}
game.__lockLootPrivacy = Object.freeze({policyVersion:1,metricsDisabled:true,legacyIdRemoved});
};
gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.userFunc0x1619ba0(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.func = function(runtimeScene, parentEventsFunctionContext) {
let scopeInstanceContainer = null;
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("LockLootPrivacy"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("LockLootPrivacy"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.registeredGdjsCallbacks = [];
gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.registeredGdjsCallbacks.push((runtimeScene) => {
    gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.func(runtimeScene, runtimeScene);
})
gdjs.registerFirstRuntimeSceneLoadedCallback(gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.registeredGdjsCallbacks[gdjs.evtsExt__LockLootPrivacy__onFirstSceneLoaded.registeredGdjsCallbacks.length - 1]);
