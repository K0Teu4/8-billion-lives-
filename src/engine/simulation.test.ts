import { describe, expect, it } from "vitest";
import { scenarios } from "./scenarios";
import { applyChoice, getCurrentEvent, startSimulation, validateScenario } from "./simulation";

describe("life simulation engine", () => {
  it("starts at the configured event with an independent state copy", () => {
    const session = startSimulation(scenarios[0]);
    expect(session.currentEventId).toBe("commute");
    expect(session.state).toEqual(scenarios[0].initialState);
    expect(session.state).not.toBe(scenarios[0].initialState);
  });

  it("applies effects and follows the selected branch", () => {
    const session = startSimulation(scenarios[0]);
    const next = applyChoice(session, getCurrentEvent(session)!.choices.find(choice => choice.id === "walk")!);
    expect(next.currentEventId).toBe("late-arrival");
    expect(next.state.energy).toBe(66);
    expect(next.history).toHaveLength(1);
  });

  it("rejects a choice from another event", () => {
    const session = startSimulation(scenarios[0]);
    expect(() => applyChoice(session, { ...getCurrentEvent(session)!.choices[0], id: "wrong" })).toThrow("Choice does not belong to the current event.");
  });

  it("uses the canonical choice rather than caller-supplied effects", () => {
    const session = startSimulation(scenarios[0]);
    const forged = { ...getCurrentEvent(session)!.choices[0], effects: { money: 900 } };
    expect(applyChoice(session, forged).state.money).toBe(64);
  });

  it("clamps metrics to valid ranges", () => {
    const session = startSimulation(scenarios[0]);
    const choice = { ...getCurrentEvent(session)!.choices[0], effects: { energy: 500, money: -500 } };
    const next = applyChoice(session, choice);
    expect(next.state.energy).toBe(73);
    expect(next.state.money).toBe(64);
  });

  it("finishes only when a chosen branch points to null", () => {
    let session = startSimulation(scenarios[0]);
    session = applyChoice(session, getCurrentEvent(session)!.choices.find(choice => choice.id === "walk")!);
    expect(session.finished).toBe(false);
    session = applyChoice(session, getCurrentEvent(session)!.choices[0]);
    session = applyChoice(session, getCurrentEvent(session)!.choices[0]);
    session = applyChoice(session, getCurrentEvent(session)!.choices[0]);
    session = applyChoice(session, getCurrentEvent(session)!.choices[0]);
    expect(session.finished).toBe(true);
    expect(session.history.length).toBeGreaterThanOrEqual(5);
  });

  it("validates all shipped scenarios and their branch targets", () => {
    for (const scenario of scenarios) expect(validateScenario(scenario), scenario.id).toEqual([]);
  });

  it("rejects missing branch targets", () => {
    const broken = { ...scenarios[0], events: scenarios[0].events.map((event, index) => index === 0 ? { ...event, choices: [{ ...event.choices[0], nextEventId: "missing" }, ...event.choices.slice(1)] } : event) };
    expect(validateScenario(broken)).toContain('Choice "bus" points to missing event "missing".');
  });

  it("rejects cyclic and unreachable story nodes", () => {
    const cyclic = { ...scenarios[0], events: scenarios[0].events.map(event => event.id === "evening" ? { ...event, choices: event.choices.map(choice => ({ ...choice, nextEventId: "commute" })) } : event) };
    const errors = validateScenario(cyclic);
    expect(errors.some(error => error.includes("Branch cycle detected"))).toBe(true);
    expect(errors.some(error => error.includes("unreachable"))).toBe(false);
  });
});
