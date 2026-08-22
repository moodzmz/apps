import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import bearImg from "@/assets/bear.jpg";
import emperorLetterImg from "@/assets/emperor-letter.jpg";
import ghostImg from "@/assets/ghost.jpg";
import bearWinVideo from "@/assets/routes/bear-win.mp4";
import ghostWinVideo from "@/assets/routes/ghost-win.mp4";
import templeImg from "@/assets/temple.jpg";
import templePrayerVideo from "@/assets/temple-prayer.mp4";
import { playSound, SOUNDS, stopSound } from "@/lib/sounds";
import { concubines } from "@/screens/play/concubines";
import CinematicSceneFrame from "@/screens/route/components/CinematicSceneFrame";
import OrnateChoiceButton from "@/screens/route/components/OrnateChoiceButton";
import ChatBubble from "@/screens/route/yi-gwibi/ChatBubble";
import useTypewriterChat from "@/screens/route/yi-gwibi/useTypewriterChat";
import { copy } from "@/content/copy";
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
  const [showBearAftermath, setShowBearAftermath] = useState(false);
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
        name: copy.yiGwibi.name,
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
        result: { type: "success", name: copy.yiGwibi.name },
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
            chapter={copy.yiGwibi.ghost.chapter}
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
                    alt={copy.yiGwibi.ghost.imageAlt}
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
                      label={copy.yiGwibi.ghost.escapeButton}
                      onClick={() => handleDeath("ghostRun")}
                    />
                    <OrnateChoiceButton
                      label={copy.yiGwibi.ghost.askButton}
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
                      label={copy.yiGwibi.ghost.continueButton}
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
                    <h1 className="type-page-title cinematic-quote mb-3">{copy.yiGwibi.ghost.title}</h1>
                    <p className="type-body cinematic-narrative break-keep whitespace-pre-line">
                      {copy.yiGwibi.ghost.encounter}
                    </p>
                    <p className="type-section-title cinematic-quote mt-3 break-keep">
                      {copy.yiGwibi.ghost.encounterQuote}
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
                    <h1 className="type-page-title cinematic-quote mb-3">{copy.yiGwibi.ghost.title}</h1>
                    <p className="type-lead cinematic-quote break-keep whitespace-pre-line">
                      {copy.yiGwibi.ghost.aftermathQuote}
                    </p>
                    <p className="type-body cinematic-narrative mt-3 break-keep whitespace-pre-line">
                      {copy.yiGwibi.ghost.aftermath}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </CinematicSceneFrame>
        ) : null}

        {step === "bear" ? (
          <CinematicSceneFrame
            chapter={copy.yiGwibi.bear.chapter}
            background={
              <AnimatePresence initial={false}>
                {showBearAftermath ? (
                  <motion.video
                    key="bear-win"
                    src={bearWinVideo}
                    poster={bearImg}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={copy.yiGwibi.bear.imageAlt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                  />
                ) : (
                  <motion.img
                    key="bear-encounter"
                    src={bearImg}
                    alt={copy.yiGwibi.bear.imageAlt}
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
                {!showBearAftermath ? (
                  <motion.div
                    key="bear-actions"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="cinematic-choices max-w-4xl"
                  >
                    <OrnateChoiceButton
                      label={copy.yiGwibi.bear.escapeButton}
                      onClick={() => handleDeath("bearRun")}
                    />
                    <OrnateChoiceButton
                      label={copy.yiGwibi.bear.feedButton}
                      onClick={() => {
                        playSound(SOUNDS.click);
                        setShowBearAftermath(true);
                      }}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="bear-aftermath-action"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="cinematic-choices max-w-md"
                  >
                    <OrnateChoiceButton
                      label={copy.yiGwibi.bear.continueButton}
                      onClick={() => advanceTo("temple")}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            }
          >
            <div className="cinematic-copy">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={showBearAftermath ? "bear-aftermath" : "bear-encounter"}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.48 }}
                >
                  <h1 className="type-page-title cinematic-quote mb-3">
                    {copy.yiGwibi.bear.title}
                  </h1>
                  <p className="type-body cinematic-narrative break-keep whitespace-pre-line">
                    {showBearAftermath
                      ? copy.yiGwibi.bear.aftermath
                      : copy.yiGwibi.bear.narrative}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </CinematicSceneFrame>
        ) : null}

        {step === "temple" ? (
          <CinematicSceneFrame
            chapter={copy.yiGwibi.temple.chapter}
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
                  aria-label={copy.yiGwibi.temple.imageAlt}
                  className="absolute inset-0 object-cover"
                />
              </>
            }
            actions={
              <div className="cinematic-choices max-w-4xl">
                <OrnateChoiceButton
                  label={copy.yiGwibi.temple.letterButton}
                  onClick={() => advanceTo("letter")}
                />
                <OrnateChoiceButton
                  label={copy.yiGwibi.temple.returnButton}
                  onClick={() => handleDeath("templeReturn")}
                />
              </div>
            }
          >
            <div className="cinematic-copy">
              <h1 className="type-page-title cinematic-quote mb-3">{copy.yiGwibi.temple.title}</h1>
              <p className="type-body cinematic-narrative break-keep whitespace-pre-line">
                {copy.yiGwibi.temple.narrative}
              </p>
              <p className="type-body-sm cinematic-narrative mt-3 break-keep">
                {copy.yiGwibi.temple.address}
              </p>
              <p className="type-lead cinematic-quote mt-2 break-keep whitespace-pre-line">
                {copy.yiGwibi.temple.refusal}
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
                <p className="type-hanzi-eyebrow text-primary/55">{copy.yiGwibi.letter.chapter}</p>
                <h1 className="type-section-title cinematic-quote mt-2">
                  {copy.yiGwibi.letter.title}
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
                        : copy.yiGwibi.letter.finalButton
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
