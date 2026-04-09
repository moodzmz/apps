import { motion } from "framer-motion";

interface GameSuccessProps {
  selectedName: string;
  onRestart: () => void;
}

const GameSuccess = ({ selectedName, onRestart }: GameSuccessProps) => {

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="relative text-center p-6 sm:p-10 border-2 border-primary/60 bg-card rounded-sm max-w-md mx-4"
      >
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary" />

        <p className="font-imperial text-primary text-3xl sm:text-4xl mb-3 sm:mb-4 text-shadow-gold">龍心大悅</p>
        <p className="font-imperial text-foreground text-base sm:text-lg mb-2">你是我想要的特别的人</p>
        <p className="text-muted-foreground text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
          "{selectedName}"을(를) 정확히 모셔왔습니다!<br />
          황제께서 크게 기뻐하시며<br />
          당신에게 금 100냥을 하사하셨습니다.
        </p>
        <p className="text-4xl sm:ext-5xl mb-6 sm:mb-8 text-shadow-gold">축하합니다</p>
        <button
          onClick={onRestart}
          className="px-8 py-3 border border-primary/50 text-primary hover:bg-primary/10 transition-colors font-imperial ng-widest"
        >
          <span style={{ fontFamily: "'Gowun Batang', serif" }}>다시 시작</span>
        </button>
      </motion.div>
    </motion.div>
  );
};

export default GameSuccess;
