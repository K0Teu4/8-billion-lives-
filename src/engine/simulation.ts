import type { Choice, LifeScenario, SimulationSession } from "./types";
export function startSimulation(scenario:LifeScenario):SimulationSession{return{scenario,currentEventId:scenario.startEventId,state:{...scenario.initialState},history:[],finished:false};}
export function getCurrentEvent(session:SimulationSession){return session.scenario.events.find(e=>e.id===session.currentEventId)??null;}
export function applyChoice(session:SimulationSession,choice:Choice):SimulationSession{
 if(session.finished)return session;
 const event=getCurrentEvent(session);
 if(!event||!event.choices.some(c=>c.id===choice.id))throw new Error("Choice does not belong to the current event.");
 const state={...session.state};
 for(const [key,delta] of Object.entries(choice.effects??{})){const metric=key as keyof typeof state;state[metric]=Math.min(metric==="money"?999:100,Math.max(0,state[metric]+(delta??0)));}
 const index=session.scenario.events.findIndex(e=>e.id===event.id),next=session.scenario.events[index+1]??null;
 return {...session,state,currentEventId:next?.id??event.id,finished:!next,history:[...session.history,{eventId:event.id,choiceId:choice.id,consequence:choice.consequence}]};
}