import { useEffect, useRef, useState } from "react";
import type { ChatEntry } from "@/screens/route/yi-gwibi/yiGwibiStory";

const TYPEWRITER_BASE_DELAY = 34;

export interface ChatMessage extends ChatEntry {
  id: string;
}

const getTypewriterDelay = (character: string) => {
  if (character === "\n") return 260;
  if (character === " ") return 18;
  if (".,!?".includes(character)) return 120;
  if ("…。.,”".includes(character)) return 180;
  return TYPEWRITER_BASE_DELAY;
};

const useTypewriterChat = () => {
  const [revealedEntries, setRevealedEntries] = useState<ChatMessage[]>([]);
  const [activeEntry, setActiveEntry] = useState<ChatMessage | null>(null);
  const [activeText, setActiveText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const runIdRef = useRef(0);
  const messageIdRef = useRef(0);

  useEffect(
    () => () => {
      runIdRef.current += 1;
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  const queueEntries = (entries: ChatEntry[], onComplete?: () => void) => {
    if (isTyping) return;

    const messages = entries.map((entry) => ({
      ...entry,
      id: `chat-${messageIdRef.current++}`,
    }));
    const runId = runIdRef.current + 1;
    runIdRef.current = runId;
    setIsTyping(true);

    let entryIndex = 0;

    const typeEntry = () => {
      if (runIdRef.current !== runId) return;

      const entry = messages[entryIndex];
      if (!entry) {
        setIsTyping(false);
        onComplete?.();
        return;
      }

      setActiveEntry(entry);
      setActiveText("");
      let characterIndex = 0;

      const typeNextCharacter = () => {
        if (runIdRef.current !== runId) return;

        characterIndex += 1;
        setActiveText(entry.text.slice(0, characterIndex));

        if (characterIndex >= entry.text.length) {
          setRevealedEntries((current) => [...current, entry]);
          setActiveEntry(null);
          setActiveText("");
          entryIndex += 1;
          timeoutRef.current = window.setTimeout(typeEntry, 260);
          return;
        }

        timeoutRef.current = window.setTimeout(
          typeNextCharacter,
          getTypewriterDelay(entry.text.charAt(characterIndex - 1)),
        );
      };

      timeoutRef.current = window.setTimeout(typeNextCharacter, 120);
    };

    typeEntry();
  };

  return {
    revealedEntries,
    activeEntry,
    activeText,
    isTyping,
    queueEntries,
  };
};

export default useTypewriterChat;
