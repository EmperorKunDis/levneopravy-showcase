import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlideConfig } from "./types";

// Load brand fonts
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Open+Sans:wght@400;600;700&display=swap";
document.head.appendChild(fontLink);

interface LevneOpravyPresenterProps {
  slides: SlideConfig[];
}

const variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 80 : -80,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -80 : 80,
  }),
};

export default function LevneOpravyPresenter({
  slides,
}: LevneOpravyPresenterProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const goTo = useCallback(
    (target: number) => {
      if (target === index || target < 0 || target >= slides.length) return;
      setDirection(target > index ? 1 : -1);
      setIndex(target);
    },
    [index, slides.length],
  );

  const goNext = useCallback(() => {
    if (index < slides.length - 1) {
      setDirection(1);
      setIndex((i) => i + 1);
    }
  }, [index, slides.length]);

  const goPrev = useCallback(() => {
    if (index > 0) {
      setDirection(-1);
      setIndex((i) => i - 1);
    }
  }, [index]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === "ArrowRight" || e.code === "Space") {
        e.preventDefault();
        goNext();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev]);

  const CurrentSlide = slides[index].component;
  const slideNumber = String(index + 1).padStart(2, "0");
  const totalSlides = String(slides.length).padStart(2, "0");

  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{
        backgroundColor: "#0a0a0a",
        backgroundImage: `radial-gradient(circle, rgba(223,0,1,0.08) 1px, transparent 1px)`,
        backgroundSize: "12px 12px",
        fontFamily: "'Open Sans', sans-serif",
      }}
    >
      {/* 4px brand red top bar */}
      <div
        className="absolute top-0 left-0 w-full z-50"
        style={{ height: 4, backgroundColor: "#DF0001" }}
      />

      {/* Header bar */}
      <div
        className="absolute top-1 left-0 w-full z-50 flex items-center justify-between px-6"
        style={{ height: 44 }}
      >
        {/* Brand name */}
        <div
          style={{
            fontSize: 14,
            letterSpacing: "1px",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          <span
            style={{
              fontFamily: "'Open Sans', sans-serif",
              fontWeight: 400,
              color: "rgba(255,255,255,0.5)",
            }}
          >
            levné
          </span>
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 800,
              color: "#DF0001",
            }}
          >
            {" "}
            OPRAVY
          </span>
          <span
            style={{
              fontSize: 8,
              color: "rgba(255,255,255,0.2)",
              marginLeft: 6,
            }}
          >
            &amp; montážní SERVIS
          </span>
        </div>

        {/* Slide counter */}
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: 13,
              color: "rgba(255,255,255,0.35)",
              letterSpacing: "1px",
            }}
          >
            {slideNumber}/{totalSlides}
          </div>
          <div
            style={{
              fontSize: 9,
              color: "rgba(255,255,255,0.2)",
              textTransform: "uppercase",
              letterSpacing: "2px",
              marginTop: 2,
            }}
          >
            MVP SHOWCASE
          </div>
        </div>
      </div>

      {/* Slide content area */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ top: 48 }}
        >
          <CurrentSlide isActive={true} direction={direction} />
        </motion.div>
      </AnimatePresence>

      {/* Dot navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-50">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="transition-all duration-200"
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor:
                i === index ? "#DF0001" : "rgba(255,255,255,0.2)",
              boxShadow: i === index ? "0 0 8px rgba(223,0,1,0.4)" : "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transform: i === index ? "scale(1.2)" : "scale(1)",
            }}
            onMouseEnter={(e) => {
              if (i !== index) {
                (e.target as HTMLElement).style.backgroundColor =
                  "rgba(255,255,255,0.4)";
              }
            }}
            onMouseLeave={(e) => {
              if (i !== index) {
                (e.target as HTMLElement).style.backgroundColor =
                  "rgba(255,255,255,0.2)";
              }
            }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* "Dalsi" button — bottom right */}
      {index < slides.length - 1 && (
        <button
          onClick={goNext}
          className="absolute bottom-5 right-6 z-50 transition-opacity duration-200"
          style={{
            backgroundColor: "#DF0001",
            color: "#FFFFFF",
            fontFamily: "'Open Sans', sans-serif",
            fontSize: 12,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "1px",
            border: "none",
            borderRadius: 0,
            padding: "16px 30px",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.backgroundColor = "#c40001";
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.backgroundColor = "#DF0001";
          }}
        >
          {`Dal\u0161\u00ED \u2192`}
        </button>
      )}
    </div>
  );
}
