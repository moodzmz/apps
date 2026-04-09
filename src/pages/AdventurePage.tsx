import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { playSound, SOUNDS } from "@/lib/sounds";
import ghostImg from "@/assets/ghost.jpg";
import bearImg from "@/assets/bear.jpg";
import templeImg from "@/assets/temple.jpg";
import scrollsImg from "@/assets/scrolls.jpg";
import concubine7 from "@/assets/concubine-7.jpg";

type Step = "ghost" | "mandu" | "bear" | "temple" | "scroll";

interface DeathInfo {
  title: string;
  chinese: string;
  text: string;
}

const adventureDeaths: Record<string, DeathInfo> = {
  ghostRun: {
    title: "원혼에게 잡히다",
    chinese: "鬼捉",
    text: "당신은 몸을 돌려 달아나려 하였으나, 원혼이 발목을 움켜쥐었습니다.\n싸늘한 손길이 온몸을 감싸더니… 당신은 끌려가고 말았습니다.",
  },
  bearRun: {
    title: "곰에게 물리다",
    chinese: "熊襲",
    text: "뒤돌아 내달렸으나, 곰의 발이 더 빨랐습니다.\n산중에 비명만이 길게 메아리쳤습니다.",
  },
  bearNoMandu: {
    title: "빈손의 대가",
    chinese: "空手之禍",
    text: "무엇이든 던지려 하였으나… 품에 아무것도 없었습니다.\n만두를 챙기지 아니한 대가를 치르게 되었습니다.",
  },
  templeReturn: {
    title: "복명 실패",
    chinese: "覆命失敗",
    text: "빈손으로 돌아온 당신을 본 황제의 눈이 차갑게 빛났습니다.\n\"쓸모없는 것이로다.\"\n그날 밤, 당신은 의금부로 끌려갔습니다.",
  },
};

const StepContainer = ({
  children,
  bgClass = "",
}: {
  children: React.ReactNode;
  bgClass?: string;
}) => (
  <div
    className={`min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-background ${bgClass}`}
  >
    {children}
  </div>
);

const ChoiceButton = ({
  label,
  onClick,
  variant = "default",
}: {
  label: string;
  onClick: () => void;
  variant?: "default" | "danger";
}) => (
  <button
    onClick={onClick}
    className={`w-full max-w-xs px-6 py-3 border-2 transition-colors text-sm sm:text-base tracking-[0.2em] ${
      variant === "danger"
        ? "border-accent/50 text-accent hover:bg-accent/10"
        : "border-primary/50 text-primary hover:bg-primary/10"
    }`}
  >
    {label}
  </button>
);

const NarrativeText = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <p
    className={`text-muted-foreground text-xs sm:text-sm leading-relaxed whitespace-pre-line text-center max-w-md ${className}`}
  >
    {children}
  </p>
);

const AdventurePage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("ghost");
  const [hasMandu, setHasMandu] = useState(false);

  const handleDeath = (deathKey: string) => {
    playSound(SOUNDS.gameover);
    const death = adventureDeaths[deathKey];
    navigate("/gameover", {
      state: {
        name: "이귀비",
        customDeath: death,
      },
    });
  };

  const handleSuccess = () => {
    playSound(SOUNDS.click);
    navigate("/success", { state: { name: "이귀비" } });
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        {step === "ghost" && (
          <StepContainer bgClass="bg-imperial-pattern">
            <div className="relative w-full max-w-sm mb-6 overflow-hidden rounded-sm border border-accent/30">
              <img
                src={ghostImg}
                alt="원혼"
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-imperial text-accent text-xl sm:text-2xl mb-2 text-center"
            >
              으흐흐흐흐...
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <NarrativeText className="mb-2">
                불당으로 향하는 어둑한 산길…{"\n"}홀연, 앞길에 하얀 형체가
                나타났다.
              </NarrativeText>
              <p className="text-accent text-sm sm:text-base text-center mb-6 font-imperial">
                "억울하다… 억울하다…"
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex flex-col gap-3 w-full items-center"
            >
              <ChoiceButton
                label="뒤돌아 도망친다"
                onClick={() => handleDeath("ghostRun")}
                variant="danger"
              />
              <ChoiceButton
                label="누구냐 묻는다"
                onClick={() => {
                  playSound(SOUNDS.click);
                  setStep("mandu");
                }}
              />
            </motion.div>
          </StepContainer>
        )}

        {step === "mandu" && (
          <StepContainer bgClass="bg-imperial-pattern">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-6"
            >
              <p className="text-foreground text-sm sm:text-base mb-4 max-w-md leading-relaxed">
                "소인은 불당으로 향하는 길이옵니다.{"\n"}당신의 천도를 빌어
                드리겠소."
              </p>
              <NarrativeText className="mb-4">
                혼백은 고이 미소 짓더니 천천히 사라졌다.{"\n"}그녀가 서 있던
                자리에…{"\n"}
                <span className="text-primary">고기만두</span>가 놓여 있었다.
              </NarrativeText>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col gap-3 w-full items-center"
            >
              <ChoiceButton
                label="품에 넣는다"
                onClick={() => {
                  playSound(SOUNDS.click);
                  setHasMandu(true);
                  setStep("bear");
                }}
              />
              <ChoiceButton
                label="그냥 지나친다"
                onClick={() => {
                  playSound(SOUNDS.click);
                  setHasMandu(false);
                  setStep("bear");
                }}
                variant="danger"
              />
            </motion.div>
          </StepContainer>
        )}

        {step === "bear" && (
          <StepContainer bgClass="bg-imperial-pattern">
            <div className="relative w-full max-w-sm mb-6 overflow-hidden rounded-sm border border-accent/30">
              <img
                src={bearImg}
                alt="곰"
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center mb-6"
            >
              <NarrativeText className="mb-2">
                선은사의 처마가 어렴풋이 보인다.{"\n"}그때, 숲에서 곰 한 마리가
                뛰쳐나왔다!
              </NarrativeText>
              <p className="text-accent text-base sm:text-lg font-imperial mt-2">
                당신은…
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col gap-3 w-full items-center"
            >
              <ChoiceButton
                label="뒤돌아 도망친다"
                onClick={() => handleDeath("bearRun")}
                variant="danger"
              />
              <ChoiceButton
                label="아무거나 던진다"
                onClick={() => {
                  if (hasMandu) {
                    playSound(SOUNDS.click);
                    setStep("temple");
                  } else {
                    handleDeath("bearNoMandu");
                  }
                }}
              />
            </motion.div>

            {hasMandu && (
              <p className="text-primary/40 text-xs mt-4 italic">
                품에 고기만두가 있다…
              </p>
            )}
          </StepContainer>
        )}

        {step === "temple" && (
          <StepContainer bgClass="bg-imperial-pattern">
            <div className="relative w-full max-w-sm mb-6 overflow-hidden rounded-sm border border-primary/30">
              <img
                src={templeImg}
                alt="선은사 불당"
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center mb-6"
            >
              <NarrativeText className="mb-3">
                선은사 불당.{"\n"}기도하는 가느다란 손, 호갑투…{"\n"}
                <span className="text-primary">이귀비</span>였다.{"\n"}과연,
                소문 그대로 아름다웠다.
              </NarrativeText>

              <div className="border border-primary/20 bg-card/50 p-4 rounded-sm max-w-sm mx-auto mb-3">
                <p className="text-foreground text-sm leading-relaxed">
                  "누구냐?"
                </p>
                <p className="text-muted-foreground text-xs mt-2">
                  "소인은 황제 폐하의 명을 받들어{"\n"}귀비 마마를 모시러
                  왔사옵니다."
                </p>
                <p className="text-foreground text-sm mt-2">
                  "아직 기도가 끝나지 않았으니,{"\n"}빈첩은 폐하를 모실 수 없다
                  전하시게."
                </p>
              </div>

              <p className="text-muted-foreground text-xs">
                당신의 대답은?
              </p>
            </motion.div>

            <div className="relative w-24 h-32 mx-auto mb-4">
              <img
                src={concubine7}
                alt="이귀비"
                className="w-full h-full object-cover rounded-sm border border-primary/30"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col gap-3 w-full items-center"
            >
              <ChoiceButton
                label="황제의 서신을 내민다"
                onClick={() => {
                  playSound(SOUNDS.click);
                  setStep("scroll");
                }}
              />
              <ChoiceButton
                label="빈손으로 되돌아간다"
                onClick={() => handleDeath("templeReturn")}
                variant="danger"
              />
            </motion.div>
          </StepContainer>
        )}

        {step === "scroll" && (
          <StepContainer bgClass="bg-imperial-pattern">
            <div className="relative w-full max-w-sm mb-6 overflow-hidden rounded-sm border border-primary/30">
              <img
                src={scrollsImg}
                alt="서신들"
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center mb-6"
            >
              <NarrativeText>
                품속에 여러 장의 서신이 있다.{"\n"}이 중 황제의 전언이 적힌
                것은?
              </NarrativeText>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col gap-3 w-full items-center"
            >
              <ChoiceButton
                label="나의 특별한 사람에게"
                onClick={handleSuccess}
              />
              <ChoiceButton label="桑元" onClick={handleSuccess} />
              <ChoiceButton
                label="이번에도 그대 옆에 있고 싶소."
                onClick={handleSuccess}
              />
            </motion.div>
          </StepContainer>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default AdventurePage;
