// The vendored 0.21.0 wrapper enumerates all handles after every step for
// topology changes made *inside* WASM by soft bodies. Rigid-only worlds
// already register each creation and removal synchronously. Keep the same
// native pipeline, event queue, contacts, CCD, solver and joint handling.
export function rigidWorld(R,world){
 if(R.version()!=='0.21.0'||!world.softBodies?.raw?.len)return world
 const sync=world.mapNewSoftBodies,colliders=world.colliders
 const sweep=colliders.unmapRemovedColliders
 if(typeof sync!=='function'||typeof sweep!=='function')return world
 world.mapNewSoftBodies=function(){
  if(this.softBodies.raw.len()||this.softBodies.len())return sync.call(this)
 }
 // removeRigidBody unmaps each attached collider before native removal.
 // Check the native count in O(1) before considering a full registry pass.
 colliders.unmapRemovedColliders=function(){
  if(world.softBodies.raw.len()||world.softBodies.len()||this.len()!==this.raw.len())sweep.call(this)
 }
 return world
}
