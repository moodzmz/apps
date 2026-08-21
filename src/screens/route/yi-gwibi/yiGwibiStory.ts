import { endingImages, type DeathInfo } from "@/screens/game-over/gameOverData";

export type YiGwibiStep = "ghost" | "bear" | "temple" | "letter";

export interface ChatEntry {
  speaker: "concubine" | "eunuch" | "system";
  text: string;
}

export interface LetterBeat {
  action: string;
  entries: ChatEntry[];
}

export const adventureDeaths: Record<string, DeathInfo> = {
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

export const letterBeats: LetterBeat[] = [
  {
    action: "황제의 서신을 펼쳐 올린다",
    entries: [
      { speaker: "system", text: "당신은 두 손으로 서신을 받쳐 올렸다." },
      { speaker: "concubine", text: "......무슨 말씀을 보내셨느냐." },
    ],
  },
  {
    action: "첫 문장을 전한다",
    entries: [
      { speaker: "eunuch", text: "나의 특별한 사람에게" },
      { speaker: "concubine", text: "......'나의 특별한 사람'이라." },
    ],
  },
  {
    action: "다음 문장을 전한다",
    entries: [
      { speaker: "eunuch", text: "이번에도 그대 옆에 있고 싶소." },
      {
        speaker: "concubine",
        text: "폐하께서는...... 아직도 그리 말씀하시는가.",
      },
    ],
  },
  {
    action: "마지막 이름을 읊는다",
    entries: [
      { speaker: "eunuch", text: "나의 桑元" },
      {
        speaker: "concubine",
        text: "......그 이름을,\n아직도 잊지 않으셨단 말인가.",
      },
    ],
  },
  {
    action: "조용히 고개를 끄덕인다",
    entries: [
      { speaker: "system", text: "당신은 말없이 고개를 끄덕였다." },
      {
        speaker: "concubine",
        text: "좋다. 본궁이 가겠네.\n기도를 마치지 못한 죄는 훗날 본궁이 스스로 감당하리다.\n폐하를 뵈러 가야지.",
      },
    ],
  },
];
