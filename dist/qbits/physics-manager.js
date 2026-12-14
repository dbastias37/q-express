// Q-bits physics/physics-manager.js, extracted Cannon runtime for Q-express.
(() => {
  'use strict';
  let world, hooks, original, adapter = null, busy = false, cannonMs = null;
  let transitioning = false;
  function cannonStep(dt) {
    const start = performance.now();
    try { return original.call(world, dt); }
    finally { cannonMs = performance.now() - start; }
  }
  function metrics() {
    if (!world) return {};
    const counts = {bodies:world.bodies.length,activeBodies:0,sleepingBodies:0,constraints:world.constraints.length,contacts:world.contacts.length};
    for (const body of world.bodies) {
      if (body.type === CANNON.Body.STATIC) continue;
      if (body.sleepState === CANNON.Body.SLEEPING) counts.sleepingBodies++;
      else counts.activeBodies++;
    }
    const shared = {engine:adapter ? 'jolt' : 'cannon', heapBytes:performance.memory?.usedJSHeapSize ?? null, ...counts};
    return adapter ? {...shared,...adapter.metrics()} : {...shared,version:'0.6.2',threads:1,stepMs:cannonMs,syncMs:0,wasmBytes:null,initMs:null,bodyCreationMs:null};
  }
  function attach(current, callbacks) {
    if (world) throw new Error('El mundo físico ya está registrado.');
    world = current; hooks = callbacks; original = world.internalStep;
    world.internalStep = cannonStep;
  }
  globalThis.QBitsPhysics={attach,metrics};})();
