import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { playSound, SOUNDS } from "@/lib/sounds";
import ghostImg from "@/assets/ghost.jpg";
import bearImg from "@/assets/bear.jpg";
import templeImg from "@/assets/temple.jpg";
import templePrayerVideo from "@/assets/temple-prayer.mp4";
import concubine7 from "@/assets/concubine-7-changpao.png";
import { concubines } from "@/screens/play/concubines";
import { endingImages, type DeathInfo } from "@/screens/game-over/gameOverData";

type Step = "ghost" | "bear" | "temple" | "letter";

interface ChatEntry {
  speaker: "concubine" | "eunuch" | "system";
  text: string;
}

const TYPEWRITER_BASE_DELAY = 34;
const yiGwibi = concubines.find((concubine) => concubine.routeId === "yi-gwibi");

interface LetterBeat {
  action: string;
  entries: ChatEntry[];
}

const adventureDeaths: Record<string, DeathInfo> = {
  ghostRun: {
    title: "원혼에게 잡히다",
    chinese: "鬼捉",
    image: endingImages.ghostCaught,
    text: "당신은 몸을 돌려 달아나려 하였으나, 원혼이 발목을 움켜쥐었습니다.\n싸늘한 손길이 온몸을 감싸더니… 당신은 끌려가고 말았습니다.",
  },
  bearRun: {
    title: "곰에게 물리다",
    chinese: "熊襲",
    image: endingImages.bearAttack,
    text: "뒤돌아 내달렸으나, 곰의 발이 더 빨랐습니다.\n산중에 비명만이 길게 메아리쳤습니다.",
  },
  templeReturn: {
    title: "복명 실패",
    chinese: "覆命失敗",
    image: endingImages.missionFailed,
    text: "빈손으로 돌아온 당신을 본 황제의 눈이 차갑게 빛났습니다.\n\"쓸모없는 것이로다.\"\n그날 밤, 당신은 의금부로 끌려갔습니다.",
  },
};

const letterBeats: LetterBeat[] = [
  {
    action: "황제의 서신을 펼쳐 올린다",
    entries: [
      {
        speaker: "system",
        text: "당신은 두 손으로 서신을 받쳐 올렸다.",
      },
      {
        speaker: "concubine",
        text: "......무슨 말씀을 보내셨느냐.",
      },
    ],
  },
  {
    action: "첫 문장을 전한다",
    entries: [
      {
        speaker: "eunuch",
        text: "나의 특별한 사람에게",
      },
      {
        speaker: "concubine",
        text: "......'나의 특별한 사람'이라.",
      },
    ],
  },
  {
    action: "다음 문장을 전한다",
    entries: [
      {
        speaker: "eunuch",
        text: "이번에도 그대 옆에 있고 싶소.",
      },
      {
        speaker: "concubine",
        text: "폐하께서는...... 아직도 그리 말씀하시는가.",
      },
    ],
  },
  {
    action: "마지막 이름을 읊는다",
    entries: [
      {
        speaker: "eunuch",
        text: "나의 桑元",
      },
      {
        speaker: "concubine",
        text: "......그 이름을,\n아직도 잊지 않으셨단 말인가.",
      },
    ],
  },
  {
    action: "조용히 고개를 끄덕인다",
    entries: [
      {
        speaker: "system",
        text: "당신은 말없이 고개를 끄덕였다.",
      },
      {
        speaker: "concubine",
        text:
          "좋다. 본궁이 가겠네.\n기도를 마치지 못한 죄는 훗날 본궁이 스스로 감당하리다.\n폐하를 뵈러 가야지.",
      },
    ],
  },
];

const ChoiceButton = ({
  label,
  onClick,
  disabled = false,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`cta-label w-full max-w-sm border-2 border-primary/50 px-6 py-3 text-base text-primary transition-colors sm:text-lg ${
      disabled ? "cursor-not-allowed opacity-45" : "hover:bg-primary/10"
    }`}
  >
    {label}
  </button>
);

const ChatBubble = ({
  entry,
  text = entry.text,
}: {
  entry: ChatEntry;
  text?: string;
}) => {
  if (entry.speaker === "system") {
    return (
      <div className="py-1 text-center">
        <p className="text-sm tracking-[0.18em] text-primary/55 sm:text-base">{text}</p>
      </div>
    );
  }

  if (entry.speaker === "eunuch") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-sm border border-primary/25 bg-primary/10 px-4 py-3 text-right shadow-[0_6px_14px_rgba(0,0,0,0.12)]">
          <p className="whitespace-pre-line text-sm leading-relaxed text-primary sm:text-base">
            "{text}"
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-primary/45 bg-black/40 shadow-[0_0_0_3px_rgba(201,162,39,0.08)] sm:h-12 sm:w-12">
        <img
          src={concubine7}
          alt="이귀비"
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/35 to-transparent" />
      </div>
      <div className="max-w-[85%] rounded-sm border border-primary/20 bg-background/50 px-4 py-3 shadow-[0_6px_14px_rgba(0,0,0,0.12)]">
        <p className="mb-1 text-xs tracking-[0.22em] text-primary/65 sm:text-sm">李貴妃</p>
        <p className="whitespace-pre-line text-base leading-relaxed text-foreground sm:text-lg">
          {text}
        </p>
      </div>
    </div>
  );
};

const getTypewriterDelay = (character: string) => {
  if (character === "\n") return 260;
  if (character === " ") return 18;
  if (".,!?".includes(character)) return 120;
  if ("…。.,".includes(character)) return 180;
  return TYPEWRITER_BASE_DELAY;
};

const YiGwibiRouteScreen = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("ghost");
  const [showGhostAftermath, setShowGhostAftermath] = useState(false);
  const [revealedBeatCount, setRevealedBeatCount] = useState(0);
  const [revealedChatEntries, setRevealedChatEntries] = useState<ChatEntry[]>([]);
  const [activeChatEntry, setActiveChatEntry] = useState<ChatEntry | null>(null);
  const [activeChatText, setActiveChatText] = useState("");
  const [isTypingChat, setIsTypingChat] = useState(false);
  const chatLogRef = useRef<HTMLDivElement>(null);
  const typingQueueRef = useRef<ChatEntry[]>([]);
  const typingTimeoutRef = useRef<number | null>(null);
  const onTypingCompleteRef = useRef<(() => void) | null>(null);
  const letterInitializedRef = useRef(false);
  const currentLetterBeat = letterBeats[revealedBeatCount];

  const clearTypingState = () => {
    if (typingTimeoutRef.current !== null) {
      window.clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }
    typingQueueRef.current = [];
    onTypingCompleteRef.current = null;
    setActiveChatEntry(null);
    setActiveChatText("");
    setIsTypingChat(false);
  };

  const processTypingQueue = () => {
    const nextEntry = typingQueueRef.current.shift();

    if (!nextEntry) {
      setIsTypingChat(false);
      onTypingCompleteRef.current?.();
      onTypingCompleteRef.current = null;
      return;
    }

    setActiveChatEntry(nextEntry);
    setActiveChatText("");

    let charIndex = 0;

    const typeNextCharacter = () => {
      charIndex += 1;
      const nextText = nextEntry.text.slice(0, charIndex);
      setActiveChatText(nextText);

      if (charIndex >= nextEntry.text.length) {
        setRevealedChatEntries((current) => [...current, nextEntry]);
        setActiveChatEntry(null);
        setActiveChatText("");
        typingTimeoutRef.current = window.setTimeout(processTypingQueue, 260);
        return;
      }

      const typedCharacter = nextEntry.text.charAt(charIndex - 1);
      typingTimeoutRef.current = window.setTimeout(
        typeNextCharacter,
        getTypewriterDelay(typedCharacter),
      );
    };

    typingTimeoutRef.current = window.setTimeout(typeNextCharacter, 120);
  };

  const queueChatEntries = (entries: ChatEntry[], onComplete?: () => void) => {
    typingQueueRef.current = [...typingQueueRef.current, ...entries];
    onTypingCompleteRef.current = onComplete ?? null;
    setIsTypingChat(true);

    if (!activeChatEntry && typingQueueRef.current.length === entries.length) {
      processTypingQueue();
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [step]);

  useEffect(() => {
    if (step !== "letter") return;
    if (!chatLogRef.current) return;

    chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight;
  }, [activeChatText, activeChatEntry, revealedChatEntries, step]);

  useEffect(() => {
    if (step !== "letter") {
      letterInitializedRef.current = false;
      clearTypingState();
      setRevealedBeatCount(0);
      setRevealedChatEntries([]);
      return;
    }

    if (letterInitializedRef.current) return;

    letterInitializedRef.current = true;
    setRevealedBeatCount(0);
    setRevealedChatEntries([]);

    return () => {
      clearTypingState();
    };
  }, [step]);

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
    navigate("/arrival", {
      state: {
        concubine: yiGwibi,
        result: { type: "success", name: "이귀비" },
      },
    });
  };

  const handleAdvanceLetterBeat = () => {
    if (!currentLetterBeat || isTypingChat) return;

    playSound(SOUNDS.click);
    queueChatEntries(currentLetterBeat.entries, () => {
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
        transition={{ duration: 0.6 }}
      >
        {step === "ghost" && (
          <div className="relative isolate min-h-screen overflow-hidden bg-black">
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img
                src={ghostImg}
                alt=""
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20" />
            </div>

            <section className="relative z-10 flex min-h-screen items-end px-6 pb-12 pt-24 sm:px-10 sm:pb-16">
              <AnimatePresence mode="wait" initial={false}>
                {!showGhostAftermath ? (
                  <motion.div
                    key="ghost-encounter"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.48 }}
                    className="mx-auto w-full max-w-xl"
                  >
                    <h1 className="mb-5 text-center text-3xl text-primary text-shadow-gold sm:text-4xl">
                      원혼
                    </h1>
                    <p className="break-keep text-center text-base leading-[2] text-foreground/80 sm:text-lg">
                      불당으로 향하는 어둑한 산길.
                      {"\n"}홀연, 앞길에 하얀 형체가 나타났다.
                    </p>
                    <p className="mt-5 break-keep text-center text-2xl leading-[1.7] text-accent sm:text-3xl">
                      “억울하다… 억울하다…”
                    </p>

                    <div className="mt-9 flex w-full flex-col items-center gap-3">
                      <ChoiceButton
                        label="뒤돌아 도망친다"
                        onClick={() => handleDeath("ghostRun")}
                      />
                      <ChoiceButton
                        label="누구냐 묻는다"
                        onClick={() => {
                          playSound(SOUNDS.click);
                          setShowGhostAftermath(true);
                        }}
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="ghost-aftermath"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.52 }}
                    className="mx-auto w-full max-w-xl"
                  >
                    <h1 className="mb-5 text-center text-3xl text-primary text-shadow-gold sm:text-4xl">
                      원혼
                    </h1>
                    <p className="break-keep text-center text-lg leading-[1.9] text-foreground sm:text-xl">
                      “소인은 불당으로 향하는 길이옵니다.
                      {"\n"}당신의 천도를 빌어 드리겠소.”
                    </p>
                    <p className="mt-7 break-keep whitespace-pre-line text-center text-base leading-[2] text-foreground/75 sm:text-lg">
                      혼백은 고이 미소 짓더니 천천히 사라졌다.
                      {"\n"}그녀가 서 있던 자리에는 고기만두 하나가 놓여 있었다.
                      {"\n"}당신은 그것을 품에 넣고 다시 길을 재촉했다.
                    </p>

                    <div className="mt-9 flex justify-center">
                      <ChoiceButton
                        label="발길을 서두른다"
                        onClick={() => {
                          playSound(SOUNDS.click);
                          setStep("bear");
                        }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </div>
        )}

        {step === "bear" && (
          <div className="relative isolate min-h-screen overflow-hidden bg-black">
            <div className="absolute inset-0 z-0">
              <img
                src={bearImg}
                alt=""
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/15" />
            </div>

            <section className="relative z-10 flex min-h-screen items-end px-6 pb-12 pt-24 sm:px-10 sm:pb-16">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="mx-auto w-full max-w-xl"
              >
                <h1 className="mb-5 text-center text-3xl text-primary text-shadow-gold sm:text-4xl">
                  곰
                </h1>
                <p className="break-keep text-center text-base leading-[2] text-foreground/80 sm:text-lg">
                  선은사의 처마가 나무 사이로 어렴풋이 보이기 시작했다.
                  {"\n"}그때였다. 숲에서 거대한 곰 한 마리가 뛰쳐나왔다.
                </p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65, duration: 0.55 }}
                  className="mt-9 flex w-full flex-col items-center gap-3"
                >
                  <ChoiceButton
                    label="뒤돌아 도망친다"
                    onClick={() => handleDeath("bearRun")}
                  />
                  <ChoiceButton
                    label="품속의 고기만두를 던진다"
                    onClick={() => {
                      playSound(SOUNDS.click);
                      setStep("temple");
                    }}
                  />
                </motion.div>
              </motion.div>
            </section>
          </div>
        )}

        {step === "temple" && (
          <div className="relative isolate min-h-[100svh] overflow-hidden bg-black">
            <div className="absolute inset-0 z-0">
              <img
                src={templeImg}
                alt=""
                className="h-full w-full scale-105 object-cover object-center opacity-60 blur-sm"
              />
              <video
                src={templePrayerVideo}
                poster={templeImg}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-center sm:object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20" />
            </div>

            <section className="relative z-10 flex min-h-[100svh] items-end px-6 pb-10 pt-20 sm:px-10 sm:pb-14">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="mx-auto w-full max-w-xl text-center"
              >
                <h1 className="mb-5 text-3xl text-primary text-shadow-gold sm:text-4xl">
                  선은사 불당
                </h1>
                <p className="break-keep text-base leading-[1.9] text-foreground/80 sm:text-lg sm:leading-[2]">
                  은은한 향불을 앞에 두고 간절히 기도하는 가느다란 손.
                  {"\n"}그녀가 천천히 고개를 돌렸다.
                  {"\n"}이귀비는 과연 소문대로 아름다웠다.
                </p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.55 }}
                  className="mt-6 space-y-3"
                >
                  <p className="break-keep text-sm leading-[1.9] text-foreground/70 sm:text-base">
                    “황제 폐하의 명으로 귀비 마마를 모시러 왔사옵니다.”
                  </p>
                  <p className="break-keep text-base leading-[1.9] text-foreground/90 sm:text-lg">
                    “아직 기도가 끝나지 않았으니,
                    {"\n"}본궁은 폐하를 모실 수 없다 전하게.”
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75, duration: 0.55 }}
                  className="mt-8 flex w-full flex-col items-center gap-3"
                >
                  <ChoiceButton
                    label="황제의 서신을 내민다"
                    onClick={() => {
                      playSound(SOUNDS.click);
                      setStep("letter");
                    }}
                  />
                  <ChoiceButton
                    label="빈손으로 되돌아간다"
                    onClick={() => handleDeath("templeReturn")}
                  />
                </motion.div>
              </motion.div>
            </section>
          </div>
        )}

        {step === "letter" && (
          <div className="relative isolate h-[100svh] overflow-hidden bg-black">
            <div className="absolute inset-0 z-0">
              <img
                src={templeImg}
                alt=""
                className="h-full w-full scale-[1.02] object-cover object-center opacity-55 blur-[1px]"
              />
              <div className="absolute inset-0 bg-black/65" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/40" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="relative z-10 mx-auto flex h-[100svh] w-full max-w-3xl flex-col px-4 pb-4 pt-5 sm:px-8 sm:pb-6 sm:pt-7"
            >
              <header className="shrink-0 border-b border-primary/20 pb-4 text-center">
                <p className="text-xs tracking-[0.32em] text-primary/55">御書</p>
                <h1 className="mt-2 text-2xl text-primary text-shadow-gold sm:text-3xl">
                  선은사 불당
                </h1>
              </header>

              <div
                ref={chatLogRef}
                className="min-h-0 flex-1 space-y-4 overflow-y-auto px-1 py-5 [scrollbar-width:none] sm:px-3 sm:py-6 [&::-webkit-scrollbar]:hidden"
              >
                <AnimatePresence initial={false}>
                  {revealedChatEntries.map((entry, index) => (
                    <motion.div
                      key={`${entry.speaker}-${index}-${entry.text}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      <ChatBubble entry={entry} />
                    </motion.div>
                  ))}
                  {activeChatEntry ? (
                    <motion.div
                      key={`typing-${activeChatEntry.speaker}-${revealedChatEntries.length}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChatBubble entry={activeChatEntry} text={activeChatText} />
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <footer className="shrink-0 border-t border-primary/20 pt-4">
                <div className="flex justify-center">
                  {currentLetterBeat ? (
                    <ChoiceButton
                      label={currentLetterBeat.action}
                      onClick={handleAdvanceLetterBeat}
                      disabled={isTypingChat}
                    />
                  ) : (
                    <ChoiceButton
                      label="이귀비를 모시고 돌아간다"
                      onClick={handleSuccess}
                      disabled={isTypingChat}
                    />
                  )}
                </div>
              </footer>
            </motion.div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default YiGwibiRouteScreen;
