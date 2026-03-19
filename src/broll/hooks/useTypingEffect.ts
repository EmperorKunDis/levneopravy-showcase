import { useEffect, useState } from "react";
import { ChatMessage } from "../types";

export function useTypingEffect(
  messages: ChatMessage[],
  isActive: boolean,
  baseDelay = 800,
) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setVisibleCount(0);
      setIsTyping(false);
      return;
    }

    if (visibleCount >= messages.length) {
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    const msg = messages[visibleCount];
    const delay = msg.delay ?? baseDelay;

    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
      setIsTyping(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [isActive, visibleCount, messages, baseDelay]);

  return {
    visibleMessages: messages.slice(0, visibleCount),
    isTyping,
    isDone: visibleCount >= messages.length,
  };
}
