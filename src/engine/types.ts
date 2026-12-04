export type LifeState = { money: number; energy: number; timePressure: number; trust: number };
export type Choice = { id: string; label: string; consequence: string; effects?: Partial<LifeState> };
export type LifeEvent = { id: string; time: string; title: string; narrative: string; detail?: string; choices: Choice[] };
export type LifeScenario = { id: string; name: string; age: number; occupation: string; location: string; country: string; initials: string; introduction: string; context: string[]; startEventId: string; events: LifeEvent[]; initialState: LifeState };
export type SimulationSession = { scenario: LifeScenario; currentEventId: string; state: LifeState; history: Array<{eventId:string;choiceId:string;consequence:string}>; finished: boolean };