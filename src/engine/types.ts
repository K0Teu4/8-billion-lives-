export type LocalizedText = { en: string; ru: string };
export type LifeState = { money: number; energy: number; timePressure: number; trust: number };
export type Choice = { id: string; label: LocalizedText; consequence: LocalizedText; effects?: Partial<LifeState>; nextEventId: string | null };
export type LifeEvent = { id: string; time: string; title: LocalizedText; narrative: LocalizedText; detail?: LocalizedText; choices: Choice[] };
export type LifeScenario = {
  id: string; name: LocalizedText; age: number; occupation: LocalizedText; location: LocalizedText;
  country: LocalizedText; initials: string; currencySymbol: string; introduction: LocalizedText; context: LocalizedText[];
  startEventId: string; moments: number; events: LifeEvent[]; initialState: LifeState;
};
export type SimulationSession = {
  scenario: LifeScenario; currentEventId: string; state: LifeState;
  history: Array<{ eventId: string; choiceId: string; consequence: LocalizedText }>;
  finished: boolean;
};
export type Language = "en" | "ru";
