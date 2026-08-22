import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import bearImg from "@/assets/bear.jpg";
import emperorLetterImg from "@/assets/emperor-letter.jpg";
import ghostImg from "@/assets/ghost.jpg";
import ghostWinVideo from "@/assets/routes/ghost-win.mp4";
import templeImg from "@/assets/temple.jpg";
import templePrayerVideo from "@/assets/temple-prayer.mp4";
import { playSound, SOUNDS, stopSound } from "@/lib/sounds";
import { concubines } from "@/screens/play/concubines";
import CinematicSceneFrame from "@/screens/route/components/CinematicSceneFrame";
import OrnateChoiceButton from "@/screens/route/components/OrnateChoiceButton";
import ChatBubble from "@/screens/route/yi-gwibi/ChatBubble";
import useTypewriterChat from "@/screens/route/yi-gwibi/useTypewriterChat";
import {
  adventureDeaths,
  letterBeats,
  type YiGwibiStep,
} from "@/screens/route/yi-gwibi/yiGwibiStory";

const yiGwibi = concubines.find((concubine) => concubine.routeId === "yi-gwibi");

const YiGwibiRouteScreen = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<YiGwibiStep>("ghost");
  const [showGhostAftermath, setShowGhostAftermath] = useState(false);
  const [revealedBeatCount, setRevealedBeatCount] = useState(0);
  const chatLogRef = useRef<HTMLDivElement>(null);
  const {
    revealedEntries,
    activeEntry,
    activeText,
    isTyping,
    queueEntries,
  } = useTypewriterChat();
  const currentLetterBeat = letterBeats[revealedBeatCount];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [step]);

  useEffect(() => {
    if (step !== "ghost" || showGhostAftermath) return;

    playSound(SOUNDS.owl, 0.45);
    return () => stopSound(SOUNDS.owl);
  }, [showGhostAftermath, step]);

  useEffect(() => {
    if (step !== "bear") return;

    playSound(SOUNDS.bear);
    return () => stopSound(SOUNDS.bear);
  }, [step]);

  useEffect(() => {
    if (step !== "letter" || !chatLogRef.current) return;
    chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight;
  }, [activeText, activeEntry, revealedEntries, step]);

  const handleDeath = (deathKey: keyof typeof adventureDeaths) => {
    playSound(SOUNDS.gameover);
    navigate("/gameover", {
      state: {
        name: "이귀비",
        customDeath: adventureDeaths[deathKey],
      },
    });
  };

  const handleSuccess = () => {
    if (!yiGwibi) {
      navigate("/play");
      return;
    }

    playSound(SOUNDS.click);
    navigate("/arrival", {
      state: {
        concubine: yiGwibi,
        result: { type: "success", name: "이귀비" },
      },
    });
  };

  const advanceTo = (nextStep: YiGwibiStep) => {
    playSound(SOUNDS.click);
    setStep(nextStep);
  };

  const handleAdvanceLetterBeat = () => {
    if (!currentLetterBeat || isTyping) return;

    playSound(SOUNDS.click);
    queueEntries(currentLetterBeat.entries, () => {
      setRevealedBeatCount((current) => current + 1);
    });
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.62 }}
      >
        {step === "ghost" ? (
          <CinematicSceneFrame
            chapter="第一幕 · 산길의 원혼"
            background={
              <AnimatePresence initial={false}>
                {showGhostAftermath ? (
                  <motion.video
                    key="ghost-win"
                    src={ghostWinVideo}
                    poster={ghostImg}
                    autoPlay
                    muted
                    loop
                    playsInline
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                  />
                ) : (
                  <motion.img
                    key="ghost-encounter"
                    src={ghostImg}
                    alt="어둑한 산길에 나타난 원혼"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                  />
                )}
              </AnimatePresence>
            }
            actions={
              <AnimatePresence mode="wait" initial={false}>
                {!showGhostAftermath ? (
                  <motion.div
                    key="ghost-actions"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="cinematic-choices max-w-4xl"
                  >
                    <OrnateChoiceButton
                      label="뒤돌아 도망친다"
                      onClick={() => handleDeath("ghostRun")}
                    />
                    <OrnateChoiceButton
                      label="누구냐 묻는다"
                      onClick={() => {
                        playSound(SOUNDS.click);
                        setShowGhostAftermath(true);
                      }}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="ghost-aftermath-action"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="cinematic-choices max-w-md"
                  >
                    <OrnateChoiceButton
                      label="발길을 서두른다"
                      onClick={() => advanceTo("bear")}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            }
          >
            <div className="cinematic-copy">
              <AnimatePresence mode="wait" initial={false}>
                {!showGhostAftermath ? (
                  <motion.div
                    key="ghost-encounter"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.48 }}
                  >
                    <h1 className="type-page-title cinematic-quote mb-3">원혼</h1>
                    <p className="type-body cinematic-narrative break-keep whitespace-pre-line">
                      불당으로 향하는 어둑한 산길.{"\n"}홀연, 앞길에 하얀 형체가 나타났다.
                    </p>
                    <p className="type-section-title cinematic-quote mt-3 break-keep">
                      “억울하다…… 억울하다……”
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="ghost-aftermath"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.52 }}
                  >
                    <h1 className="type-page-title cinematic-quote mb-3">원혼</h1>
                    <p className="type-lead cinematic-quote break-keep whitespace-pre-line">
                      “소인은 불당으로 향하는 길이옵니다.{"\n"}당신의 천도를 빌어 드리겠소.”
                    </p>
                    <p className="type-body cinematic-narrative mt-3 break-keep whitespace-pre-line">
                      혼백은 희미하게 미소 짓더니 천천히 사라졌다.{"\n"}그녀가 서 있던 자리에는 고기만두 하나가 놓여 있었다.{"\n"}당신은 그것을 품에 넣고 다시 길을 재촉했다.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </CinematicSceneFrame>
        ) : null}

        {step === "bear" ? (
          <CinematicSceneFrame
            chapter="第二幕 · 산중의 짐승"
            background={<img src={bearImg} alt="산길을 막아선 거대한 곰" />}
            actions={
              <div className="cinematic-choices max-w-4xl">
                <OrnateChoiceButton
                  label="뒤돌아 도망친다"
                  onClick={() => handleDeath("bearRun")}
                />
                <OrnateChoiceButton
                  label="품속의 고기만두를 던진다"
                  onClick={() => advanceTo("temple")}
                />
              </div>
            }
          >
            <div className="cinematic-copy">
              <h1 className="type-page-title cinematic-quote mb-3">곰</h1>
              <p className="type-body cinematic-narrative break-keep whitespace-pre-line">
                선은사의 처마가 나무 사이로 어렴풋이 보이기 시작했다.{"\n"}그때였다. 숲에서 거대한 곰 한 마리가 뛰쳐나왔다.
              </p>
            </div>
          </CinematicSceneFrame>
        ) : null}

        {step === "temple" ? (
          <CinematicSceneFrame
            chapter="第三幕 · 선은사 불당"
            background={
              <>
                <img
                  src={templeImg}
                  alt=""
                  className="absolute inset-0 scale-105 opacity-55 blur-sm"
                />
                <video
                  src={templePrayerVideo}
                  poster={templeImg}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="선은사 불당에서 기도하는 이귀비"
                  className="absolute inset-0 object-cover"
                />
              </>
            }
            actions={
              <div className="cinematic-choices max-w-4xl">
                <OrnateChoiceButton
                  label="황제의 서신을 내민다"
                  onClick={() => advanceTo("letter")}
                />
                <OrnateChoiceButton
                  label="빈손으로 되돌아간다"
                  onClick={() => handleDeath("templeReturn")}
                />
              </div>
            }
          >
            <div className="cinematic-copy">
              <h1 className="type-page-title cinematic-quote mb-3">선은사 불당</h1>
              <p className="type-body cinematic-narrative break-keep whitespace-pre-line">
                은은한 향불 너머로 가느다란 두 손이 간절히 모여 있었다.{"\n"}그녀가 천천히 고개를 돌렸다. 이귀비는 과연 소문대로 아름다웠다.
              </p>
              <p className="type-body-sm cinematic-narrative mt-3 break-keep">
                “황제 폐하의 명으로 귀비 마마를 모시러 왔사옵니다.”
              </p>
              <p className="type-lead cinematic-quote mt-2 break-keep whitespace-pre-line">
                “아직 기도가 끝나지 않았으니,{"\n"}본궁은 폐하를 모실 수 없다고 전하라.”
              </p>
            </div>
          </CinematicSceneFrame>
        ) : null}

        {step === "letter" ? (
          <main className="ui-viewport-canvas relative isolate overflow-hidden bg-black">
            <div className="absolute inset-0 -z-20">
              <img
                src={emperorLetterImg}
                alt=""
                className="h-full w-full scale-[1.02] object-cover object-[38%_center] opacity-55 blur-[1px] sm:object-center"
              />
            </div>
            <div className="absolute inset-0 -z-10 bg-black/65" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-transparent to-black/55" />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62 }}
              className="mx-auto flex h-full w-full max-w-3xl flex-col px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-6 sm:pt-7"
            >
              <header className="shrink-0 border-b border-primary/20 pb-4 text-center">
                <p className="type-hanzi-eyebrow text-primary/55">第四幕 · 御書</p>
                <h1 className="type-section-title cinematic-quote mt-2">
                  황제의 진심
                </h1>
              </header>

              <div
                ref={chatLogRef}
                className="min-h-0 flex-1 space-y-4 overflow-y-auto px-1 py-5 [scrollbar-width:none] sm:px-3 sm:py-6 [&::-webkit-scrollbar]:hidden"
              >
                <AnimatePresence initial={false}>
                  {revealedEntries.map((entry) => (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      <ChatBubble entry={entry} />
                    </motion.div>
                  ))}
                  {activeEntry ? (
                    <motion.div
                      key={activeEntry.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChatBubble entry={activeEntry} text={activeText} />
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <footer className="shrink-0 border-t border-primary/20 pt-4">
                <div className="mx-auto max-w-md">
                  <OrnateChoiceButton
                    label={
                      currentLetterBeat
                        ? currentLetterBeat.action
                        : "이귀비를 모시고 돌아간다"
                    }
                    onClick={
                      currentLetterBeat ? handleAdvanceLetterBeat : handleSuccess
                    }
                    disabled={isTyping}
                  />
                </div>
              </footer>
            </motion.div>
          </main>
        ) : null}
      </motion.div>
    </AnimatePresence>
  );
};

export default YiGwibiRouteScreen;
