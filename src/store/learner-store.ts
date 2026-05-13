"use client";

import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import type {
  LearnerPerformance,
  LearnerProfile,
  LearningPath,
  LearningPathStep,
} from "../types/learner";

interface LearnerStoreState {
  learners: LearnerProfile[];
  selectedLearnerId: string | null;
  currentLearner: LearnerProfile | null;
  performanceByLearnerId: Record<string, LearnerPerformance>;
  learningPathByLearnerId: Record<string, LearningPath>;
  activeGoalId: string | null;
  isLoading: boolean;
  error: string | null;
}

interface LearnerStoreActions {
  setLearners: (learners: LearnerProfile[]) => void;
  upsertLearner: (learner: LearnerProfile) => void;
  removeLearner: (learnerId: string) => void;
  selectLearner: (learnerId: string | null) => void;
  setCurrentLearner: (learner: LearnerProfile | null) => void;
  setLearnerPerformance: (learnerId: string, performance: LearnerPerformance) => void;
  setLearningPath: (learnerId: string, path: LearningPath) => void;
  updateLearningPathStep: (learnerId: string, stepId: string, patch: Partial<LearningPathStep>) => void;
  setActiveGoal: (goalId: string | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  resetLearnerState: () => void;
}

type LearnerStore = LearnerStoreState & LearnerStoreActions;

const initialState: LearnerStoreState = {
  learners: [],
  selectedLearnerId: null,
  currentLearner: null,
  performanceByLearnerId: {},
  learningPathByLearnerId: {},
  activeGoalId: null,
  isLoading: false,
  error: null,
};

export const useLearnerStore = create<LearnerStore>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        setLearners: (learners) => {
          const { selectedLearnerId } = get();
          const selectedLearner = learners.find((learner) => learner.id === selectedLearnerId) ?? null;

          set({ learners, currentLearner: selectedLearner, error: null }, false, "learner/setLearners");
        },

        upsertLearner: (learner) => {
          const { learners, selectedLearnerId } = get();
          const exists = learners.some((item) => item.id === learner.id);
          const nextLearners = exists
            ? learners.map((item) => (item.id === learner.id ? learner : item))
            : [learner, ...learners];

          set(
            {
              learners: nextLearners,
              currentLearner: selectedLearnerId === learner.id ? learner : get().currentLearner,
              error: null,
            },
            false,
            "learner/upsertLearner",
          );
        },

        removeLearner: (learnerId) => {
          const { selectedLearnerId, performanceByLearnerId, learningPathByLearnerId } = get();
          const { [learnerId]: _removedPerformance, ...nextPerformance } = performanceByLearnerId;
          const { [learnerId]: _removedPath, ...nextPaths } = learningPathByLearnerId;

          set(
            {
              learners: get().learners.filter((learner) => learner.id !== learnerId),
              selectedLearnerId: selectedLearnerId === learnerId ? null : selectedLearnerId,
              currentLearner: selectedLearnerId === learnerId ? null : get().currentLearner,
              performanceByLearnerId: nextPerformance,
              learningPathByLearnerId: nextPaths,
            },
            false,
            "learner/removeLearner",
          );
        },

        selectLearner: (learnerId) => {
          const learner = get().learners.find((item) => item.id === learnerId) ?? null;

          set(
            {
              selectedLearnerId: learnerId,
              currentLearner: learner,
            },
            false,
            "learner/selectLearner",
          );
        },

        setCurrentLearner: (learner) => {
          set(
            {
              currentLearner: learner,
              selectedLearnerId: learner?.id ?? null,
            },
            false,
            "learner/setCurrentLearner",
          );
        },

        setLearnerPerformance: (learnerId, performance) => {
          set(
            (state) => ({
              performanceByLearnerId: {
                ...state.performanceByLearnerId,
                [learnerId]: performance,
              },
            }),
            false,
            "learner/setLearnerPerformance",
          );
        },

        setLearningPath: (learnerId, path) => {
          set(
            (state) => ({
              learningPathByLearnerId: {
                ...state.learningPathByLearnerId,
                [learnerId]: path,
              },
            }),
            false,
            "learner/setLearningPath",
          );
        },

        updateLearningPathStep: (learnerId, stepId, patch) => {
          const currentPath = get().learningPathByLearnerId[learnerId];

          if (!currentPath) return;

          const updatedSteps = currentPath.steps.map((step) =>
            step.id === stepId ? { ...step, ...patch } : step,
          );

          const completedSteps = updatedSteps.filter((step) => step.status === "completed").length;
          const progressPercentage = updatedSteps.length
            ? Math.round((completedSteps / updatedSteps.length) * 100)
            : 0;

          get().setLearningPath(learnerId, {
            ...currentPath,
            steps: updatedSteps,
            progressPercentage,
            updatedAt: new Date().toISOString(),
          });
        },

        setActiveGoal: (goalId) => {
          set({ activeGoalId: goalId }, false, "learner/setActiveGoal");
        },

        setLoading: (isLoading) => {
          set({ isLoading }, false, "learner/setLoading");
        },

        setError: (error) => {
          set({ error, isLoading: false }, false, "learner/setError");
        },

        resetLearnerState: () => {
          set(initialState, false, "learner/resetLearnerState");
        },
      }),
      {
        name: "atompath-learner-store",
        storage: createJSONStorage(() => localStorage),
        partialize: (state: LearnerStore) => ({
          selectedLearnerId: state.selectedLearnerId,
          activeGoalId: state.activeGoalId,
        }),
      },
    ),
    { name: "LearnerStore" },
  ),
);

export const selectCurrentLearnerPerformance = (state: LearnerStore) =>
  state.currentLearner ? state.performanceByLearnerId[state.currentLearner.id] ?? null : null;

export const selectCurrentLearningPath = (state: LearnerStore) =>
  state.currentLearner ? state.learningPathByLearnerId[state.currentLearner.id] ?? null : null;
