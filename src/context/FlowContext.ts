import { createContext } from "react";

export type FlowContextType = {
  email: string;
  setEmail: (value: string) => void;
  attemptedUsername: string;
  setAttemptedUsername: (value: string) => void;
  attemptedPassword: string;
  setAttemptedPassword: (value: string) => void;
  loadSeconds: number;
  setLoadSeconds: (value: number) => void;
  generatedPassword: string;
  setGeneratedPassword: (value: string) => void;
  blackjackComplete: boolean;
  setBlackjackComplete: (value: boolean) => void;
  horseRaceComplete: boolean;
  setHorseRaceComplete: (value: boolean) => void;
  diceComplete: boolean;
  setDiceComplete: (value: boolean) => void;
  resetFlow: () => void;
};

export const FlowContext = createContext<FlowContextType | undefined>(
  undefined,
);
