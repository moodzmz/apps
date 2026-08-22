import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { Concubine } from "@/screens/play/concubines";
import { copy } from "@/content/copy";

interface ConcubineVideoScreenProps {
  concubine: Concubine;
  caption: string;
  onComplete: () => void;
}

const FALLBACK_DURATION = 2800;

const ConcubineVideoScreen = ({
  concubine,
  caption,
  onComplete,
}: ConcubineVideoScreenProps) => {
  const hasCompleted = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const hasVideo = Boolean(concubine.videoSrc);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const complete = () => {
    if (hasCompleted.current) return;
    hasCompleted.current = true;
    onCompleteRef.current();
  };

  useEffect(() => {
    if (hasVideo) return;
    // Until each route has its own film, this holds the same pacing and handoff.
    const timer = window.setTimeout(() => {
      if (hasCompleted.current) return;
      hasCompleted.current = true;
      onCompleteRef.current();
    }, FALLBACK_DURATION);
    return () => window.clearTimeout(timer);
  }, [hasVideo]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="ui-viewport-canvas fixed inset-0 z-40 bg-black"
    >
      {hasVideo ? (
        <video
          autoPlay
          muted
          playsInline
          poster={concubine.image}
          src={concubine.videoSrc}
          onEnded={complete}
          onError={complete}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1.15 }}
          transition={{ duration: FALLBACK_DURATION / 1000, ease: "linear" }}
          src={concubine.image}
          alt=""
          className={`h-full w-full object-cover object-top opacity-70 ${
            concubine.grayscale ? "grayscale contrast-110" : ""
          }`}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/30" />
      <div className="absolute inset-x-6 bottom-[15%] text-center sm:inset-x-12">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="type-section-title text-foreground"
        >
          {caption}
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="type-hanzi-eyebrow mt-3 text-primary/80"
        >
          {copy.video.chapter}
        </motion.h2>
      </div>
      <button
        type="button"
        onClick={complete}
        className="cta-label absolute bottom-7 right-6 text-sm text-foreground/65 transition-colors hover:text-primary sm:right-10"
      >
        {copy.video.skipButton}
      </button>
    </motion.main>
  );
};

export default ConcubineVideoScreen;
