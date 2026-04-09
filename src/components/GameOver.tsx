import { useEffect, useMemo } from "react";
import { playSound, SOUNDS } from "@/lib/sounds";
import { motion } from "framer-motion";

const punishments = [
  {
    title: "곤장 80대",
    chinese: "杖八十",
    text: "내시인 당신은 곤장 80대에 처해졌습니다.\n엉덩이가 남아나질 않을 것입니다.",
  },
  {
    title: "계화탕",
    chinese: "桂花湯",
    text: "황제께서 내시에게 계화탕을 하사하셨습니다.\n달콤한 향기의 그 탕약... 마신 후 당신은 영원히 눈을 감았습니다.",
  },
  {
    title: "냉궁 유배",
    chinese: "冷宮流配",
    text: "당신은 냉궁으로 쫓겨나 평생 빛을 보지 못하게 되었습니다.\n차가운 벽만이 당신의 벗이 될 것입니다.",
  },
  {
    title: "참수형",
    chinese: "斬首",
    text: "황제의 분노가 극에 달했습니다.\n오문 앞에서 참수형에 처해졌습니다. 목이 달아났습니다.",
  },
  {
    title: "능지처참",
    chinese: "凌遲處斬",
    text: "대역죄로 능지처참에 처해졌습니다.\n차마 입에 담을 수 없는 형벌이 당신을 기다립니다.",
  },
  {
    title: "정배 3천리",
    chinese: "定配三千里",
    text: "황제의 자비로 목숨은 건졌으나...\n변방 3천리 밖으로 유배되었습니다. 다시는 궁으로 돌아올 수 없습니다.",
  },
  {
    title: "태감 강등",
    chinese: "降爲末等",
    text: "내시 직위가 박탈되어 최하급 잡역으로 강등되었습니다.\n앞으로 평생 뒷간 청소만 해야 합니다.",
  },
  {
    title: "백단향 하사",
    chinese: "賜白綾",
    text: "황제께서 하얀 비단 한 필을 하사하셨습니다.\n그 뜻을 알아챈 당신은... 스스로 매듭을 지었습니다.",
  },
  {
    title: "장살",
    chinese: "杖殺",
    text: "황제의 진노를 사 곤장으로 매를 맞았습니다.\n멈추라는 명이 끝내 내려오지 않았습니다.",
  },
  {
    title: "폐서인",
    chinese: "廢庶人",
    text: "내시 직첩이 불태워지고 궁에서 쫓겨났습니다.\n이제 당신은 아무것도 아닌 평민일 뿐입니다.",
  },
  {
    title: "독주 하사",
    chinese: "賜鴆酒",
    text: "황제께서 술 한 잔을 하사하셨습니다.\n한 모금 넘기자 온몸에 불이 붙는 듯했고... 그것이 마지막이었습니다.",
  },
  {
    title: "옥사",
    chinese: "獄死",
    text: "의금부 옥에 갇힌 채 세상과 단절되었습니다.\n아무도 찾지 않는 어둠 속에서 조용히 숨이 끊어졌습니다.",
  },
];

const notBadEnding = {
  title: "묵인",
  chinese: "凝望遠方",
  text: "황제께서는 아무 말 없이 창 너머 먼 곳을 바라보셨습니다.\n그 눈빛 속에 그리운 이의 그림자가 어렸습니다.\n\"...물러가거라.\"\n목숨은 건졌으나, 황제의 마음은 끝내 닿지 못한 곳에 있었습니다.",
  isNotBad: true,
};

interface GameOverProps {
  selectedName: string;
  onRestart: () => void;
  customDeath?: { title: string; chinese: string; text: string };
}

const GameOver = ({ selectedName, onRestart, customDeath }: GameOverProps) => {
  const result = useMemo(() => {
    if (customDeath) return customDeath;
    const roll = Math.random();
    if (roll < 0.05) return notBadEnding;
    return punishments[Math.floor(Math.random() * punishments.length)];
  }, [customDeath]);

  const isNotBad = "isNotBad" in result;

  useEffect(() => {
    playSound(isNotBad ? SOUNDS.notbad : SOUNDS.gameover);
  }, [isNotBad]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background bg-imperial-pattern"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className={`relative text-center p-10 border-2 bg-card rounded-sm max-w-md mx-4 ${isNotBad ? "border-silver/50" : "border-accent/50"}`}
      >
        <div className={`absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 ${isNotBad ? "border-silver" : "border-primary"}`} />
        <div className={`absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 ${isNotBad ? "border-silver" : "border-primary"}`} />
        <div className={`absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 ${isNotBad ? "border-silver" : "border-primary"}`} />
        <div className={`absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 ${isNotBad ? "border-silver" : "border-primary"}`} />

        <p className="font-imperial text-accent text-3xl sm:text-4xl mb-3 sm:mb-4">{result.chinese}</p>
        <p className="text-foreground text-base sm:text-lg mb-2">{result.title}</p>
        <p className="text-muted-foreground text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed whitespace-pre-line">
          {!customDeath && (
            <>
              "{selectedName}"을(를) 데려왔으나...<br />
              {isNotBad
                ? "황제께서 원하신 후궁은 아니었습니다. 그러나..."
                : "황제께서 원하신 후궁이 아니었습니다."}
              <br />
            </>
          )}
          {result.text}
        </p>
        <p className="font-imperial text-accent text-4xl sm:text-5xl mb-6 sm:mb-8">
          {isNotBad ? "NOT BAD" : "GAME OVER"}
        </p>
        <button
          onClick={onRestart}
          className="px-6 sm:px-8 py-2.5 sm:py-3 border-2 border-primary/50 text-primary hover:bg-primary/10 transition-colors text-lg sm:text-xl tracking-[0.2em]"
        >
          다시 시작
        </button>
      </motion.div>
    </motion.div>
  );
};

export default GameOver;
