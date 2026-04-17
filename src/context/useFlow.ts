import { useContext } from "react";
import { FlowContext } from "./FlowContext";

export function useFlow() {
  const context = useContext(FlowContext);

  if (!context) {
    throw new Error("useFlow must be used inside a FlowProvider");
  }

  return context;
}
