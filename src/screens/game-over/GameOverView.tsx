import { motion } from "framer-motion";
import { getObjectParticle } from "@/lib/korean";
import type { DeathInfo, GameOverResult } from "@/screens/game-over/gameOverData";
import { copy } from "@/content/copy";

interface GameOverViewProps {
  result: GameOverResult;
  selectedName: string;
  customDeath?: DeathInfo;
  onReturnToIntro: () => void;
}

const GameOverView = ({
  result,
  selectedName,
  customDeath,
  onReturnToIntro,
}: GameOverViewProps) => {
  const isNotBad = Boolean(result.isNotBad);
  const hasEndingMedia = Boolean(result.image || result.video);
  const endingText = customDeath
    ? result.text
    : isNotBad
      ? [
          copy.endings.wrongResult(
            selectedName,
            getObjectParticle(selectedName),
          ),
          result.text,
        ].join("\n")
      : [
          copy.endings.failedResult(
            selectedName,
            getObjectParticle(selectedName),
          ),
          copy.endings.failedResultSecondLine,
          result.text,
        ].join("\n");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="ui-viewport-canvas fixed inset-0 z-50 flex flex-col bg-background"
    >
      {result.video ? (
        <video
          src={result.video}
          poster={result.image}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : result.image ? (
        <img
          src={result.image}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover ${
            isNotBad ? "object-[center_43%]" : ""
          }`}
        />
      ) : null}
      <div
        className={`absolute inset-0 ${
          hasEndingMedia
            ? "bg-gradient-to-t from-black via-black/75 to-black/10"
            : "bg-imperial-pattern"
        }`}
      />
      <div className="ui-canvas-scroll relative z-10 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.55 }}
          className={`mx-auto flex min-h-full w-full max-w-2xl flex-col justify-end px-7 pb-4 pt-24 text-center sm:px-12 sm:pb-6 ${
            hasEndingMedia ? "" : "bg-card/80"
          }`}
        >
          <h1 className="type-hanzi-display mb-3 text-accent sm:mb-4">
            {result.chinese}
          </h1>
          <h2 className="type-section-title mb-2 text-foreground">
            {result.title}
          </h2>
          <p className="type-body-sm mb-5 whitespace-pre-line text-foreground/80 sm:mb-7">
            {endingText}
          </p>
          {!isNotBad ? (
            <p className="type-page-title text-accent">GAME OVER</p>
          ) : null}
        </motion.div>
      </div>
      <footer className="ui-canvas-action w-full">
        <div className="mx-auto max-w-xl">
          <button
            onClick={onReturnToIntro}
            className="cta-action cta-label max-w-none"
          >
            {copy.endings.returnToIntroButton}
          </button>
        </div>
      </footer>
    </motion.div>
  );
};

export default GameOverView;
