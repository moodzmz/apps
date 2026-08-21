import { motion } from "framer-motion";
import trueEndingHands from "@/assets/endings/true-ending-hands.jpg";

interface SuccessViewProps {
  selectedName: string;
  onReturnToIntro: () => void;
}

const getObjectParticle = (word: string) => {
  const lastCharacter = word.charCodeAt(word.length - 1);
  const hasFinalConsonant = (lastCharacter - 0xac00) % 28 !== 0;
  return hasFinalConsonant ? "을" : "를";
};

const SuccessView = ({
  selectedName,
  onReturnToIntro,
}: SuccessViewProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 overflow-hidden bg-background"
    >
      <img
        src={trueEndingHands}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/10" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.55 }}
        className="relative mx-auto flex min-h-full w-full max-w-2xl flex-col justify-end px-7 pb-12 pt-24 text-center sm:px-12 sm:pb-16"
      >
        <h1 className="type-hanzi-display mb-3 text-primary text-shadow-gold">
          龍心大悅
        </h1>
        <h2 className="type-section-title mb-5 text-foreground">
          황제의 마음이 크게 기뻐하였다
        </h2>
        <p className="type-body-sm mb-7 text-foreground/80">
          “{selectedName}”{getObjectParticle(selectedName)} 정확히 모셔왔다.
          <br />
          황제께서는 크게 기뻐하시며
          <br />
          당신에게 금 백 냥을 하사하셨다.
        </p>
        <p className="type-page-title mb-8 text-primary text-shadow-gold">
          TRUE ENDING
        </p>
        <button
          onClick={onReturnToIntro}
          className="cta-action cta-label max-w-none"
        >
          다시 선택하기
        </button>
      </motion.div>
    </motion.div>
  );
};

export default SuccessView;
