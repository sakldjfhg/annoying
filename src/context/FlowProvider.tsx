import { useMemo, useState, type ReactNode } from "react";
import { FlowContext } from "./FlowContext";

export function FlowProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState("");
  const [attemptedUsername, setAttemptedUsername] = useState("");
  const [attemptedPassword, setAttemptedPassword] = useState("");
  const [loadSeconds, setLoadSeconds] = useState(8);
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [blackjackComplete, setBlackjackComplete] = useState(false);
  const [horseRaceComplete, setHorseRaceComplete] = useState(false);
  const [diceComplete, setDiceComplete] = useState(false);

  const resetFlow = () => {
    setEmail("");
    setAttemptedUsername("");
    setAttemptedPassword("");
    setLoadSeconds(8);
    setGeneratedPassword("");
    setBlackjackComplete(false);
    setHorseRaceComplete(false);
    setDiceComplete(false);
  };

  const value = useMemo(
    () => ({
      email,
      setEmail,
      attemptedUsername,
      setAttemptedUsername,
      attemptedPassword,
      setAttemptedPassword,
      loadSeconds,
      setLoadSeconds,
      generatedPassword,
      setGeneratedPassword,
      blackjackComplete,
      setBlackjackComplete,
      horseRaceComplete,
      setHorseRaceComplete,
      diceComplete,
      setDiceComplete,
      resetFlow,
    }),
    [
      email,
      attemptedUsername,
      attemptedPassword,
      loadSeconds,
      generatedPassword,
      blackjackComplete,
      horseRaceComplete,
      diceComplete,
    ],
  );

  return <FlowContext.Provider value={value}>{children}</FlowContext.Provider>;
}
