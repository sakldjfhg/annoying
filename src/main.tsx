import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { FlowProvider } from "./context/FlowProvider";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <FlowProvider>
        <App />
      </FlowProvider>
    </HashRouter>
  </React.StrictMode>,
);
