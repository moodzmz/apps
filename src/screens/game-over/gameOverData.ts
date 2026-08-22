import caning80 from "@/assets/endings/caning-80.jpg";
import osmanthusTea from "@/assets/endings/osmanthus-tea.jpg";
import coldPalaceLabor from "@/assets/endings/cold-palace-labor.jpg";
import beheading from "@/assets/endings/beheading.jpg";
import lingchi from "@/assets/endings/lingchi.jpg";
import exile3000Li from "@/assets/endings/exile-3000-li.jpg";
import menialLabor from "@/assets/endings/menial-labor.jpg";
import whiteSilk from "@/assets/endings/white-silk.jpg";
import beatenToDeath from "@/assets/endings/beaten-to-death.jpg";
import palaceExpulsion from "@/assets/endings/palace-expulsion.jpg";
import poisonedWine from "@/assets/endings/poisoned-wine.jpg";
import prisonDeath from "@/assets/endings/prison-death.jpg";
import ghostCaught from "@/assets/endings/ghost-caught.jpg";
import bearAttack from "@/assets/endings/bear-attack.jpg";
import emptyHanded from "@/assets/endings/empty-handed.jpg";
import missionFailed from "@/assets/endings/mission-failed.jpg";
import coldPalaceFury from "@/assets/endings/cold-palace-fury.jpg";
import forbearance from "@/assets/endings/forbearance.jpg";

export type DeathInfo = {
  title: string;
  chinese: string;
  text: string;
  image?: string;
  video?: string;
};

export const endingImages = {
  caning80,
  osmanthusTea,
  coldPalaceLabor,
  beheading,
  lingchi,
  exile3000Li,
  menialLabor,
  whiteSilk,
  beatenToDeath,
  palaceExpulsion,
  poisonedWine,
  prisonDeath,
  ghostCaught,
  bearAttack,
  emptyHanded,
  missionFailed,
  coldPalaceFury,
  forbearance,
};

export type GameOverResult = DeathInfo & {
  isNotBad?: true;
};

const NOT_BAD_PROBABILITY = 0.4;

export const punishments: GameOverResult[] = [
  {
    title: "곤장 80대",
    chinese: "杖八十",
    image: endingImages.caning80,
    text: "내시인 당신은 곤장 80대에 처해졌습니다.\n엉덩이가 남아나질 않을 것입니다.",
  },
  {
    title: "계화탕",
    chinese: "桂花湯",
    image: endingImages.osmanthusTea,
    text: "황제께서 내시에게 계화탕을 하사하셨습니다.\n달콤한 향기가 감도는 탕약……\n한 모금을 삼킨 뒤 당신은 다시 눈을 뜨지 못했습니다.",
  },
  {
    title: "냉궁 잡역",
    chinese: "發往冷宮",
    image: endingImages.coldPalaceLabor,
    text: "당신은 인적 끊긴 냉궁으로 보내졌습니다.\n이제부터 그곳의 모든 허드렛일은\n당신의 몫입니다.",
  },
  {
    title: "참수형",
    chinese: "斬首",
    image: endingImages.beheading,
    text: "황제의 분노가 극에 달했습니다.\n궁문 밖으로 끌려간 당신은\n그날 다시 돌아오지 못했습니다.",
  },
  {
    title: "능지처참",
    chinese: "凌遲處斬",
    image: endingImages.lingchi,
    text: "대역죄에 준하는 죄를 물어\n가장 무거운 형벌이 내려졌습니다.\n그 뒤의 일은 누구도 입에 올리지 않았습니다.",
  },
  {
    title: "삼천리 발배",
    chinese: "發配三千里",
    image: endingImages.exile3000Li,
    text: "황제의 자비로 목숨은 건졌으나……\n변방 삼천리 밖으로 발배되었습니다.\n다시는 황궁으로 돌아올 수 없습니다.",
  },
  {
    title: "천역 강등",
    chinese: "拔下賤當差",
    image: endingImages.menialLabor,
    text: "내관의 직위가 박탈되었습니다.\n앞으로 당신에게 맡겨질 일은\n궁에서도 가장 꺼리는 잡역뿐입니다.",
  },
  {
    title: "백릉 하사",
    chinese: "賜白綾",
    image: endingImages.whiteSilk,
    text: "황제께서 하얀 비단 한 필을 하사하셨습니다.\n그 뜻을 알아챈 순간,\n당신은 더 이상 아무 말도 할 수 없었습니다.",
  },
  {
    title: "장살",
    chinese: "杖殺",
    image: endingImages.beatenToDeath,
    text: "황제의 진노를 산 당신에게\n곤장이 내려졌습니다.\n그러나……\n멈추라는 명은 끝내 내려오지 않았습니다.",
  },
  {
    title: "궁문 축출",
    chinese: "革役逐宮",
    image: endingImages.palaceExpulsion,
    text: "내관의 직첩이 거두어지고\n궁문 밖으로 쫓겨났습니다.\n목숨은 건졌으나\n다시는 황궁에 들어올 수 없습니다.",
  },
  {
    title: "독주 하사",
    chinese: "賜鴆酒",
    image: endingImages.poisonedWine,
    text: "황제께서 술 한 잔을 하사하셨습니다.\n한 모금 넘긴 순간\n그것이 평범한 술이 아니었음을 알았습니다.",
  },
  {
    title: "옥사",
    chinese: "獄死",
    image: endingImages.prisonDeath,
    text: "당신은 신형사의 옥에 갇혔습니다.\n바깥 소식 하나 들리지 않는 어둠 속에서\n아무도 모르게 생을 마쳤습니다.",
  },
];

export const notBadEnding: GameOverResult = {
  title: "묵인",
  chinese: "凝望遠方",
  image: endingImages.forbearance,
  text: '폐하께서는 아무 말 없이 창 너머 먼 곳을 바라보셨습니다.\n그 눈빛에는 그리운 이의 그림자가 어렸습니다.\n“……물러가라.”\n오늘은 목숨을 건졌으나, 내일은 어떨지 모릅니다.',
  isNotBad: true,
};

export const pickGameOverResult = (
  customDeath?: DeathInfo,
): GameOverResult => {
  if (customDeath) {
    return customDeath;
  }

  const roll = Math.random();
  if (roll < NOT_BAD_PROBABILITY) {
    return notBadEnding;
  }

  return punishments[Math.floor(Math.random() * punishments.length)];
};
