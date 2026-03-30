import { SlideConfig } from "./types";
import LevneOpravyPresenter from "./LevneOpravyPresenter";

import LOSlide1Upload from "./components/LOSlide1Upload";
import LOSlide2Matching from "./components/LOSlide2Matching";
import LOSlide3Bids from "./components/LOSlide3Bids";
import LOSlide4Connect from "./components/LOSlide4Connect";
import LOSlide5Tracking from "./components/LOSlide5Tracking";
import LOSlide6Complete from "./components/LOSlide6Complete";
import LOSlide7Dashboard from "./components/LOSlide7Dashboard";

const slides: SlideConfig[] = [
  { component: LOSlide1Upload, label: "01 — Nahrání účtenky" },
  { component: LOSlide2Matching, label: "02 — AI matching" },
  { component: LOSlide3Bids, label: "03 — Nabídka řemeslníka" },
  { component: LOSlide4Connect, label: "04 — Potvrzení a termín" },
  { component: LOSlide5Tracking, label: "05 — Aktualizace a upgrade" },
  { component: LOSlide6Complete, label: "06 — Dokončení a hodnocení" },
  { component: LOSlide7Dashboard, label: "07 — Dashboard majitele" },
];

export default function LevneOpravyApp() {
  return <LevneOpravyPresenter slides={slides} />;
}
