import { useEffect, useState } from "react";

export function useSequentialReveal(
  totalSteps: number,
  isActive: boolean,
  interval = 800,
  initialDelay = 500,
) {
  const [visibleSteps, setVisibleSteps] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setVisibleSteps(0);
      return;
    }

    let step = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const reveal = () => {
      step++;
      setVisibleSteps(step);
      if (step < totalSteps) {
        timers.push(setTimeout(reveal, interval));
      }
    };

    timers.push(setTimeout(reveal, initialDelay));

    return () => timers.forEach(clearTimeout);
  }, [isActive, totalSteps, interval, initialDelay]);

  return visibleSteps;
}
