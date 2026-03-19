import { useEffect, useState } from "react";

export function useSlideAnimation(isActive: boolean, delay = 0) {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => setShouldAnimate(true), delay);
      return () => clearTimeout(timer);
    }
    setShouldAnimate(false);
  }, [isActive, delay]);

  return shouldAnimate;
}
