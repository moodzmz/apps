import concubine7 from "@/assets/concubine-7-changpao.jpg";
import type { ChatEntry } from "@/screens/route/yi-gwibi/yiGwibiStory";

interface ChatBubbleProps {
  entry: ChatEntry;
  text?: string;
}

const ChatBubble = ({ entry, text = entry.text }: ChatBubbleProps) => {
  if (entry.speaker === "system") {
    return (
      <div className="py-1 text-center">
        <p className="type-body-sm tracking-[0.18em] text-primary/55">{text}</p>
      </div>
    );
  }

  if (entry.speaker === "eunuch") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-sm border border-primary/25 bg-primary/10 px-4 py-3 text-right shadow-[0_6px_14px_rgba(0,0,0,0.12)]">
          <p className="type-body-sm whitespace-pre-line text-primary">“{text}”</p>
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
        <p className="type-hanzi-eyebrow mb-1 text-primary/65">李貴妃</p>
        <p className="type-body whitespace-pre-line text-foreground">{text}</p>
      </div>
    </div>
  );
};

export default ChatBubble;
