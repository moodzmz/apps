import { motion } from "framer-motion";
import trueEndingHands from "@/assets/endings/true-ending-hands.jpg";
import { getObjectParticle } from "@/lib/korean";

interface SuccessViewProps {
  selectedName: string;
  onReturnToIntro: () => void;
}

const SuccessView = ({
  selectedName,
  onReturnToIntro,
}: SuccessViewProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="ui-viewport-canvas fixed inset-0 z-50 flex flex-col bg-background"
    >
      <img
        src={trueEndingHands}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/10" />
      <div className="ui-canvas-scroll relative z-10 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.55 }}
          className="mx-auto flex min-h-full w-full max-w-2xl flex-col justify-end px-7 pb-4 pt-24 text-center sm:px-12 sm:pb-6"
        >
          <h1 className="type-hanzi-display mb-3 text-primary text-shadow-gold">
            龍心大悅
          </h1>
          <h2 className="type-section-title mb-5 text-foreground">
            마침내 폐하의 뜻을 이루었다
          </h2>
          <p className="type-body-sm mb-7 text-foreground/80">
            “{selectedName}”{getObjectParticle(selectedName)} 정확히 모셔왔다.
            <br />
            황제께서는 말없이 그녀의 손을 맞잡으셨다.
            <br />
            그날 밤, 당신에게 금 백 냥이 내려졌다.
          </p>
          <p className="type-page-title text-primary text-shadow-gold">
            TRUE ENDING
          </p>
        </motion.div>
      </div>
      <footer className="ui-canvas-action w-full">
        <div className="mx-auto max-w-xl">
          <button
            onClick={onReturnToIntro}
            className="cta-action cta-label max-w-none"
          >
            다시 선택하기
          </button>
        </div>
      </footer>
    </motion.div>
  );
};

export default SuccessView;
