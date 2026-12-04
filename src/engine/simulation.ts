import type { Choice, LifeScenario, SimulationSession } from "./types";

export function startSimulation(scenario: LifeScenario): SimulationSession {
  return { scenario, currentEventId: scenario.startEventId, state: { ...scenario.initialState }, history: [], finished: false };
}

export function getCurrentEvent(session: SimulationSession) {
  return session.scenario.events.find(event => event.id === session.currentEventId) ?? null;
}

export function applyChoice(session: SimulationSession, submittedChoice: Choice): SimulationSession {
  if (session.finished) return session;
  const event = getCurrentEvent(session);
  if (!event) throw new Error("Current event does not exist.");
  const choice = event.choices.find(item => item.id === submittedChoice.id);
  if (!choice) throw new Error("Choice does not belong to the current event.");

  const state = { ...session.state };
  for (const [key, delta] of Object.entries(choice.effects ?? {})) {
    const metric = key as keyof typeof state;
    const ceiling = metric === "money" ? 999 : 100;
    state[metric] = Math.min(ceiling, Math.max(0, state[metric] + (delta ?? 0)));
  }

  const nextId = choice.nextEventId;
  if (nextId !== null && !session.scenario.events.some(item => item.id === nextId)) {
    throw new Error(`Next event "${nextId}" does not exist.`);
  }
  return {
    ...session,
    state,
    currentEventId: nextId ?? event.id,
    finished: nextId === null,
    history: [...session.history, { eventId: event.id, choiceId: choice.id, consequence: choice.consequence }]
  };
}

export function validateScenario(scenario: LifeScenario): string[] {
  const errors: string[] = [];
  const ids = new Set(scenario.events.map(event => event.id));
  if (!ids.has(scenario.startEventId)) errors.push("Start event does not exist.");
  if (ids.size !== scenario.events.length) errors.push("Event IDs must be unique.");
  for (const event of scenario.events) {
    if (event.choices.length < 2) errors.push(`Event "${event.id}" needs at least two choices.`);
    for (const choice of event.choices) {
      if (choice.nextEventId !== null && !ids.has(choice.nextEventId)) errors.push(`Choice "${choice.id}" points to missing event "${choice.nextEventId}".`);
    }
  }

  const visited = new Set<string>();
  const visiting = new Set<string>();
  const visit = (eventId: string) => {
    if (visiting.has(eventId)) { errors.push(`Branch cycle detected at event "${eventId}".`); return; }
    if (visited.has(eventId)) return;
    const event = scenario.events.find(item => item.id === eventId);
    if (!event) return;
    visiting.add(eventId);
    for (const choice of event.choices) if (choice.nextEventId) visit(choice.nextEventId);
    visiting.delete(eventId);
    visited.add(eventId);
  };
  if (ids.has(scenario.startEventId)) visit(scenario.startEventId);
  for (const event of scenario.events) if (!visited.has(event.id)) errors.push(`Event "${event.id}" is unreachable from the start.`);
  return errors;
}
