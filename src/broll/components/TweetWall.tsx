import { motion } from "framer-motion";
import { BRollSlideProps } from "../types";
import {
  aiHypeTweets,
  tweetWallTitle,
  tweetWallSubtitle,
} from "../data/tweetData";
import { useSlideAnimation } from "../hooks/useSlideAnimation";
import SlideDescription from "./SlideDescription";

const sentimentColors = {
  positive: {
    bg: "bg-emerald-500/5",
    border: "border-emerald-500/20",
    badge: "text-emerald-400 bg-emerald-400/10",
  },
  negative: {
    bg: "bg-red-500/5",
    border: "border-red-500/20",
    badge: "text-red-400 bg-red-400/10",
  },
  neutral: {
    bg: "bg-white/[0.03]",
    border: "border-white/10",
    badge: "text-white/40 bg-white/5",
  },
};

export default function TweetWall({ isActive }: BRollSlideProps) {
  const animate = useSlideAnimation(isActive, 300);

  const col1 = aiHypeTweets.filter((_, i) => i % 2 === 0);
  const col2 = aiHypeTweets.filter((_, i) => i % 2 === 1);

  const renderTweet = (
    tweet: (typeof aiHypeTweets)[number],
    i: number,
    colOffset: number,
  ) => {
    const colors = sentimentColors[tweet.sentiment];
    return (
      <motion.div
        key={tweet.handle}
        className={`${colors.bg} ${colors.border} border rounded-xl p-4`}
        initial={{ opacity: 0, y: 30 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5 + (i + colOffset) * 0.15, duration: 0.4 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/30 text-xs font-bold">
            {tweet.author[0]}
          </div>
          <div>
            <div className="text-white text-xs font-medium">{tweet.author}</div>
            <div className="text-white/50 text-[10px]">{tweet.handle}</div>
          </div>
          <div
            className={`ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded ${colors.badge}`}
          >
            {tweet.sentiment.toUpperCase()}
          </div>
        </div>
        <div className="text-white/80 text-sm leading-relaxed mb-2">
          {tweet.text}
        </div>
        <div className="text-white/40 text-xs">{tweet.likes} likes</div>
      </motion.div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-8">
      <motion.h2
        className="text-white text-3xl font-bold mb-2 tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        animate={animate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {tweetWallTitle}
      </motion.h2>
      <motion.p
        className="text-white/70 text-sm mb-8"
        initial={{ opacity: 0 }}
        animate={animate ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {tweetWallSubtitle}
      </motion.p>

      <div className="grid grid-cols-2 gap-4 max-w-[850px] w-full max-h-[65vh] overflow-hidden">
        <div className="space-y-4">
          {col1.map((t, i) => renderTweet(t, i, 0))}
        </div>
        <div className="space-y-4">
          {col2.map((t, i) => renderTweet(t, i, 0.5))}
        </div>
      </div>

      <SlideDescription
        animate={animate}
        text={`Sociální sítě jsou plné extrémních názorů na AI \u2014 od \u201Enahradí všechny programátory\u201C po \u201Eje to jen autokomplit\u201C. Realita je někde uprostřed, ale hype a strach generují víc kliků než nuancované hodnocení.`}
      />
    </div>
  );
}
