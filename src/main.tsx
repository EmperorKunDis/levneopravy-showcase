import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const BRollApp = lazy(() => import("./broll/BRollApp"));

const isBRoll = window.location.hash === "#broll";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {isBRoll ? (
      <Suspense
        fallback={
          <div className="w-screen h-screen bg-black flex items-center justify-center text-white/30">
            Načítání...
          </div>
        }
      >
        <BRollApp />
      </Suspense>
    ) : (
      <App />
    )}
  </React.StrictMode>,
);
