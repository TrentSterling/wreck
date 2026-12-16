import {Scenery} from './scenery.js'
import {Fleet} from './fleet.js'
import {Hazards} from './hazards.js'
import {Twister} from './twister.js'
import {Collapse} from './collapse.js?v=55'
import {Rig} from './rig.js'
import {Powers} from './powers.js'

// These systems share one simulation clock, collider space and destruction graph.
export class Features{
 constructor(sim,street){
  this.sim=sim;sim.features=this
  sim.collapse=new Collapse(sim)
  sim.scenery=new Scenery(sim,street)
  sim.fleet=new Fleet(sim)
  sim.hazards=new Hazards(sim)
  sim.twister=new Twister(sim)
  sim.rig=new Rig(sim)
  sim.powers=new Powers(sim)
  sim.world.propagateModifiedBodyPositionsToColliders()
 }
 step(){
  const s=this.sim
  s.scenery.step();s.fleet.step();s.powers.step();s.rig.step()
  s.twister.step();s.hazards.step();s.collapse.step()
 }
 act(cmd,eye,dir,args={}){
  const s=this.sim
  if(['enter','exit','drive','spawn'].includes(cmd)){
   if(cmd!=='drive'){s.held=null;s.rig.act('cancel',eye,dir,{})}
   return s.fleet.act(cmd,eye,dir,args)
  }
  if(cmd==='tornado'||cmd==='clear')return s.twister.act(cmd,eye,dir,args)
  if(['fire','water','blackout'].includes(cmd))return s.hazards.act(cmd,eye,dir,args)
  if(['smash','slam','lift'].includes(cmd))return s.powers.act(cmd,eye,dir,args)
  return s.rig.act(cmd,eye,dir,args)
 }
 snapshot(){
  const s=this.sim
  return {fleet:s.fleet.snapshot(),scenery:s.scenery.snapshot(),hazards:s.hazards.snapshot(),
   rig:s.rig.snapshot(),twister:s.twister.snapshot(),collapse:s.collapse.snapshot()}
 }
}
