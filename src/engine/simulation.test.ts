import {describe,expect,it} from "vitest";
import {scenarios} from "./scenarios";
import {applyChoice,getCurrentEvent,startSimulation} from "./simulation";
describe("life simulation engine",()=>{
 it("starts at the first event with an independent state copy",()=>{const s=startSimulation(scenarios[0]);expect(s.currentEventId).toBe("commute");expect(s.state).toEqual(scenarios[0].initialState);expect(s.state).not.toBe(scenarios[0].initialState);});
 it("applies effects and advances",()=>{const s=startSimulation(scenarios[0]);const n=applyChoice(s,getCurrentEvent(s)!.choices[0]);expect(n.currentEventId).toBe("reception");expect(n.state.energy).toBe(73);expect(n.history).toHaveLength(1);});
 it("rejects a choice from another event",()=>{const s=startSimulation(scenarios[0]);expect(()=>applyChoice(s,{id:"wrong",label:"",consequence:""})).toThrow("Choice does not belong to the current event.");});
 it("clamps metrics",()=>{const s=startSimulation(scenarios[0]);const e=getCurrentEvent(s)!;const n=applyChoice(s,{...e.choices[0],effects:{energy:500,money:-500}});expect(n.state.energy).toBe(100);expect(n.state.money).toBe(0);});
 it("ends after all four moments",()=>{let s=startSimulation(scenarios[0]);while(!s.finished){const e=getCurrentEvent(s)!;s=applyChoice(s,e.choices[0]);}expect(s.history).toHaveLength(4);});
});