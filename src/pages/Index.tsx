import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { playSound, preloadSounds, SOUNDS } from "@/lib/sounds";
import { concubines } from "@/data/concubines";

const preloadImages = (): Promise<void[]> => {
  return Promise.all(
    concubines.map(
      (c) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = c.image;
        }),
    ),
  );
};

const Index = () => {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    Promise.all([preloadSounds(), preloadImages()]).then(() => setReady(true));
    playSound(SOUNDS.opening);
  }, []);

  const handleStart = () => {
    playSound(SOUNDS.click);
    navigate("/play");
  };

  return (
    <div className="min-h-screen bg-background bg-imperial-pattern flex flex-col relative overflow-hidden">
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex-1 flex flex-col items-center justify-center px-4"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center max-w-lg"
        >
          <p className="font-imperial text-primary text-5xl sm:text-6xl md:text-7xl mb-3 text-shadow-gold">綠頭牌</p>
          <p className="text-foreground text-base sm:text-lg mb-1">≪녹두패:운명의 명부≫</p>
          <div className="w-16 sm:w-24 h-px bg-primary/40 mx-auto my-4 sm:my-6" />
          <div className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-6 sm:mb-8 space-y-1 px-2">
            {[
              "당신은 오늘 처음 황궁에 들어온 신참 내시..",
              "",
              "숨소리조차 조심해야 하는 이 궁에서,",
              "작은 실수 하나는 곧 목숨을 잃는 실책이 됩니다.",
              "",
              "명부를 들고 후궁전으로 향하는 당신...",
              "과연 안신제(安信帝)의 마음에 드는 후궁을 골라 모셔올 수 있을 것인가?",
              "",
              "수많은 선택지 속에서",
              "황제의 마음에 드는 단 한 사람을 골라내십시오.",
            ].map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.25, duration: 0.5 }}
                className={line === "" ? "h-3" : ""}
              >
                {line}
              </motion.p>
            ))}
          </div>
          <motion.button
            whileHover={ready ? { scale: 1.05 } : {}}
            whileTap={ready ? { scale: 0.95 } : {}}
            onClick={ready ? handleStart : undefined}
            disabled={!ready}
            className={`px-8 sm:px-10 py-3 sm:py-4 border-2 border-primary/50 text-primary transition-all text-xl sm:text-2xl tracking-[0.2em] sm:tracking-[0.3em] ${
              ready ? "hover:bg-primary/10 cursor-pointer" : "opacity-50 cursor-not-allowed"
            }`}
          >
            {ready ? "명부를 펼치다" : "준비 중..."}
          </motion.button>
        </motion.div>
      </motion.div>

      <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    </div>
  );
};

export default Index;
