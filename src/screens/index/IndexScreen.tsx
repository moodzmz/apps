import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { playSound, preloadSounds, SOUNDS } from "@/lib/sounds";
import { concubines } from "@/screens/play/concubines";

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

const IndexScreen = () => {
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
    <main className="relative flex min-h-[100svh] flex-col overflow-hidden bg-background bg-imperial-pattern">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-1 flex-col items-center justify-center px-4 py-8"
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-xl text-center"
        >
          <h1 className="type-hanzi-hero mb-3 text-primary text-shadow-gold">
            綠頭牌
          </h1>
          <h2 className="type-section-title mb-1 text-foreground">
            ≪녹두패:운명의 명부≫
          </h2>
          <div className="mx-auto my-4 h-px w-16 bg-primary/40 sm:my-6 sm:w-24" />
          <div className="type-body-sm mb-6 space-y-1.5 px-2 text-muted-foreground sm:mb-8">
            {[
              "당신은 오늘 처음 황궁에 든 신참 내관.",
              "",
              "숨소리조차 조심해야 하는 이 궁에서,",
              "작은 실수 하나가 곧 목숨을 앗아갈 수 있습니다.",
              "",
              "명부를 받들고 후궁전으로 향하는 당신.",
              "과연 안신제(安信帝)의 마음에 드는 후궁을 골라 모셔올 수 있을 것인가?",
              "",
              "일곱 명의 후궁 가운데",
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
            className={`cta-action cta-label mx-auto ${
              ready ? "cursor-pointer" : "cursor-not-allowed opacity-50"
            }`}
          >
            {ready ? "명부를 펼치다" : "준비 중..."}
          </motion.button>
        </motion.div>
      </motion.div>

      <div className="h-1 w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    </main>
  );
};

export default IndexScreen;
