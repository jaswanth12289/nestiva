import { create } from 'zustand';
import { RELOCATION_JOURNEY_STEPS, JourneyStepDefinition } from '@nestiva/shared';

interface JourneyState {
  steps: Array<JourneyStepDefinition & { isCompleted: boolean }>;
  completedCount: number;
  progressPercent: number;
  toggleStep: (stepId: string) => void;
  setSteps: (steps: Array<{ stepId: string; isCompleted: boolean }>) => void;
}

export const useJourneyStore = create<JourneyState>((set) => ({
  steps: RELOCATION_JOURNEY_STEPS.map((s) => ({
    ...s,
    isCompleted: s.id === 'city_select', // default completed for initial state
  })),
  completedCount: 1,
  progressPercent: Math.round((1 / RELOCATION_JOURNEY_STEPS.length) * 100),
  toggleStep: (stepId: string) =>
    set((state) => {
      const nextSteps = state.steps.map((step) =>
        step.id === stepId ? { ...step, isCompleted: !step.isCompleted } : step,
      );
      const count = nextSteps.filter((s) => s.isCompleted).length;
      return {
        steps: nextSteps,
        completedCount: count,
        progressPercent: Math.round((count / RELOCATION_JOURNEY_STEPS.length) * 100),
      };
    }),
  setSteps: (serverSteps) =>
    set((state) => {
      const map = new Map(serverSteps.map((s) => [s.stepId, s.isCompleted]));
      const nextSteps = state.steps.map((s) => ({
        ...s,
        isCompleted: map.get(s.id) ?? s.isCompleted,
      }));
      const count = nextSteps.filter((s) => s.isCompleted).length;
      return {
        steps: nextSteps,
        completedCount: count,
        progressPercent: Math.round((count / RELOCATION_JOURNEY_STEPS.length) * 100),
      };
    }),
}));
