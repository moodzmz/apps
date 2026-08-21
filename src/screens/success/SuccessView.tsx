import { motion } from "framer-motion";

interface SuccessViewProps {
  selectedName: string;
  image: string;
  onRestart: () => void;
}

const getObjectParticle = (word: string) => {
  const lastCharacter = word.charCodeAt(word.length - 1);
  const hasFinalConsonant = (lastCharacter - 0xac00) % 28 !== 0;
  return hasFinalConsonant ? "을" : "를";
};

const SuccessView = ({ selectedName, image, onRestart }: SuccessViewProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 overflow-hidden bg-background"
    >
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/10" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.55 }}
        className="relative mx-auto flex min-h-full w-full max-w-2xl flex-col justify-end px-7 pb-12 pt-24 text-center sm:px-12 sm:pb-16"
      >
        <p className="mb-3 font-title text-5xl text-primary text-shadow-gold sm:text-6xl">
          龍心大悅
        </p>
        <p className="mb-5 text-lg text-foreground sm:text-xl">
          황제의 마음이 크게 기뻐하였다
        </p>
        <p className="mb-7 text-sm leading-[1.8] text-foreground/80 sm:text-base">
          “{selectedName}”{getObjectParticle(selectedName)} 정확히 모셔왔다.
          <br />
          황제께서는 크게 기뻐하시며
          <br />
          당신에게 금 백 냥을 하사하셨다.
        </p>
        <p className="mb-8 text-4xl text-primary text-shadow-gold sm:text-5xl">
          TRUE ENDING
        </p>
        <button
          onClick={onRestart}
          className="cta-label border border-primary/45 bg-black/20 px-8 py-3 text-lg text-primary transition-colors hover:bg-primary/10"
        >
          다시 선택하기
        </button>
      </motion.div>
    </motion.div>
  );
};

export default SuccessView;
