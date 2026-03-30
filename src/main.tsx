import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const BRollApp = lazy(() => import("./broll/BRollApp"));
const LevneOpravyApp = lazy(() => import("./broll/LevneOpravyApp"));

const hash = window.location.hash;
const isBRoll = hash === "#broll";
const isLevneOpravy = hash === "#levneopravy";

const LoadingFallback = (
  <div className="w-screen h-screen bg-black flex items-center justify-center text-white/30">
    Načítání...
  </div>
);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {isBRoll ? (
      <Suspense fallback={LoadingFallback}>
        <BRollApp />
      </Suspense>
    ) : isLevneOpravy ? (
      <Suspense fallback={LoadingFallback}>
        <LevneOpravyApp />
      </Suspense>
    ) : (
      <App />
    )}
  </React.StrictMode>,
);
