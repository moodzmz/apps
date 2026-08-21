import { motion } from "framer-motion";
import type { DeathInfo, GameOverResult } from "@/screens/game-over/gameOverData";

interface GameOverViewProps {
  result: GameOverResult;
  selectedName: string;
  customDeath?: DeathInfo;
  onRestart: () => void;
}

const GameOverView = ({
  result,
  selectedName,
  customDeath,
  onRestart,
}: GameOverViewProps) => {
  const isNotBad = Boolean(result.isNotBad);
  const hasEndingImage = Boolean(result.image);
  const endingText = customDeath
    ? result.text
    : [
        `“${selectedName}”을 모셔왔으나……`,
        isNotBad
          ? "황제께서 원하신 후궁은 아니었습니다. 그러나…"
          : "황제께서 원하신 후궁이 아니었습니다.",
        result.text,
      ].join("\n");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 overflow-hidden bg-background"
    >
      {result.image ? (
        <img
          src={result.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      <div
        className={`absolute inset-0 ${
          hasEndingImage
            ? "bg-gradient-to-t from-black via-black/75 to-black/10"
            : "bg-imperial-pattern"
        }`}
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.55 }}
        className={`relative mx-auto flex min-h-full w-full max-w-2xl flex-col justify-end px-7 pb-12 pt-24 text-center sm:px-12 sm:pb-16 ${
          hasEndingImage ? "" : "bg-card/80"
        }`}
      >
        <p className="mb-3 font-title text-4xl text-accent sm:mb-4 sm:text-5xl">
          {result.chinese}
        </p>
        <p className="mb-2 text-lg text-foreground sm:text-xl">
          {result.title}
        </p>
        <p className="mb-5 whitespace-pre-line text-sm leading-[1.8] text-foreground/80 sm:mb-7 sm:text-base">
          {endingText}
        </p>
        <p className="mb-7 text-4xl text-accent sm:mb-9 sm:text-5xl">
          {isNotBad ? "NOT BAD" : "GAME OVER"}
        </p>
        <button
          onClick={onRestart}
          className="cta-label border border-primary/45 bg-black/20 px-6 py-2.5 text-xl text-primary transition-colors hover:bg-primary/10 sm:px-8 sm:py-3"
        >
          다시 선택하기
        </button>
      </motion.div>
    </motion.div>
  );
};

export default GameOverView;
