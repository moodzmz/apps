import type { ComponentType } from "react";
import YiGwibiRouteScreen from "@/screens/route/YiGwibiRouteScreen";
import img1 from "@/assets/concubine-1-changpao.png";
import img2 from "@/assets/concubine-2-changpao.png";
import img3 from "@/assets/concubine-3-changpao.png";
import img4 from "@/assets/concubine-4-changpao.png";
import img5 from "@/assets/concubine-5-changpao.png";
import img6 from "@/assets/concubine-6-changpao.png";
import { endingImages } from "@/screens/game-over/gameOverData";

export interface DeathInfo {
  title: string;
  chinese: string;
  text: string;
  image?: string;
}

export interface RouteResult {
  type: "gameover" | "success";
  name: string;
  customDeath?: DeathInfo;
}

export interface ScriptedRouteAction {
  label: string;
  hidden?: boolean;
  nextSceneId?: string;
  result?: RouteResult;
}

export interface ScriptedRouteScene {
  id: string;
  image: string;
  imageAlt: string;
  overline?: string;
  narrative: string;
  quote?: string;
  actions: ScriptedRouteAction[];
}

export interface ScriptedRouteConfig {
  kind: "scripted";
  routeId: string;
  name: string;
  initialSceneId: string;
  scenes: ScriptedRouteScene[];
}

interface CustomRouteConfig {
  kind: "custom";
  routeId: string;
  name: string;
  component: ComponentType;
}

export type ConcubineRouteConfig = ScriptedRouteConfig | CustomRouteConfig;

const returnToCourt = (name: string): RouteResult => ({
  type: "gameover",
  name,
});

const createShortRoute = ({
  routeId,
  name,
  image,
  narrative,
  quote,
  customDeath,
  primaryLabel = "조심스레 교지를 전한다",
  secondaryLabel = "무리하게 재촉한다",
  hideSecondaryAction = true,
  primaryResult,
}: {
  routeId: string;
  name: string;
  image: string;
  narrative: string;
  quote?: string;
  customDeath: DeathInfo;
  primaryLabel?: string;
  secondaryLabel?: string;
  hideSecondaryAction?: boolean;
  primaryResult?: RouteResult;
}): ScriptedRouteConfig => ({
  kind: "scripted",
  routeId,
  name,
  initialSceneId: "audience",
  scenes: [
    {
      id: "audience",
      image,
      imageAlt: name,
      narrative,
      quote,
      actions: [
        {
          label: primaryLabel,
          result: primaryResult ?? returnToCourt(name),
        },
        {
          label: secondaryLabel,
          hidden: hideSecondaryAction,
          result: {
            type: "gameover",
            name,
            customDeath,
          },
        },
      ],
    },
  ],
});

export const kimGwibiEnding: DeathInfo = {
  title: "냉궁의 진노",
  chinese: "冷宮震怒",
  image: endingImages.coldPalaceFury,
  text: "비록 이 몸이 총애와는 멀어졌다고 하나\n궁중의 법도를 모르는 게 아니다!\n네 놈이 나를 희롱하는 게냐!",
};

export const concubineRoutes: Record<string, ConcubineRouteConfig> = {
  "yi-gwibi": {
    kind: "custom",
    routeId: "yi-gwibi",
    name: "이귀비",
    component: YiGwibiRouteScreen,
  },
  "jang-bin": createShortRoute({
    routeId: "jang-bin",
    name: "장빈",
    image: img1,
    narrative:
      "장빈의 궁에 들자, 먼지 한 점 없이 닦인 병장기와 오래된 휘장이 먼저 눈에 들어왔다.\n그녀는 이미 황제의 마음이 자신에게서 떠났음을 알고 있었으나, 끝내 예를 잃지 않은 채 당신을 맞이했다.",
    quote: "예전처럼 다시 한 번만 저를 봐주시옵소서.",
    // Keep this route and ending data ready for a later branch expansion.
    hideSecondaryAction: true,
    customDeath: {
      title: "창끝의 화",
      chinese: "槍端之禍",
      text: "장빈은 말없이 창끝을 내려다보더니, 당신의 무례를 더는 참지 않았습니다.\n발걸음을 그르친 순간 팔자에도 없던 피를 보았습니다.",
    },
  }),
  "jun-bin": createShortRoute({
    routeId: "jun-bin",
    name: "준빈",
    image: img2,
    narrative:
      "준빈의 처소에는 은은한 탕약 냄새가 감돌았다.\n그녀는 마치 늘 그 자리에 있었던 사람처럼 차분히 앉아 당신의 전갈을 기다리고 있었다.",
    quote: "따뜻한 탕약처럼 곁을 데워드리겠사옵니다.",
    customDeath: {
      title: "약탕의 실수",
      chinese: "藥湯之失",
      text: "준빈을 재촉하던 손길이 약탕 그릇을 건드렸습니다.\n엎질러진 탕약과 함께 궁인들의 비명이 터졌고, 모든 책임은 당신 몫이 되었습니다.",
    },
  }),
  "jeong-dabeung": createShortRoute({
    routeId: "jeong-dabeung",
    name: "정답응",
    image: img3,
    narrative:
      "정답응의 처소 앞에는 아직 따끈한 야참 냄새가 남아 있었다.\n당신을 본 그녀는 반가운지 눈을 반짝였으나, 황제가 찾는 밤의 기류와는 어딘가 어긋나 있었다.",
    quote: "시침도 좋지만… 먼저 야참은 어떠하옵니까?",
    customDeath: {
      title: "야참 소동",
      chinese: "夜饌騷動",
      text: "무턱대고 재촉하던 당신의 팔꿈치가 상을 쳤습니다.\n국물이 비단 위로 번지자, 그날의 실수는 삽시간에 궁 전체의 웃음거리가 되었습니다.",
    },
  }),
  "i-sangjae": createShortRoute({
    routeId: "i-sangjae",
    name: "이상재",
    image: img4,
    narrative:
      "한참을 기다린 끝에야 이상재의 문이 반쯤 열렸다.\n그녀는 세상 일에 마음을 두지 않는 얼굴로 당신을 훑어보며, 황명의 무게조차 멀찍이 두려 하는 듯했다.",
    quote: "굳이 찾으셨다면 나가겠사오나, 아니면 이만 물러가겠사옵니다.",
    customDeath: {
      title: "문전박대",
      chinese: "閉門逐客",
      text: "재촉하는 소리에 문이 완전히 닫혀 버렸습니다.\n당신은 문틈에 손을 끼운 채 쓰러졌고, 돌아온 것은 황제의 냉담한 문책뿐이었습니다.",
    },
  }),
  "heo-sangjae": createShortRoute({
    routeId: "heo-sangjae",
    name: "허상재",
    image: img5,
    narrative:
      "허상재의 처소에서는 늦은 밤에도 현과 비파 소리가 그치지 않았다.\n그녀는 음악을 멈추며 웃었지만, 그 미소에는 황제를 향한 절절함보다 무대의 여운이 더 짙게 남아 있었다.",
    quote: "오늘 밤은 악기 대신 제 마음을 들려드리겠사옵니다.",
    customDeath: {
      title: "악률의 파문",
      chinese: "樂律之禍",
      text: "허상재를 다그치던 순간, 줄 하나가 사납게 끊어졌습니다.\n날카로운 줄끝이 뺨을 스치고 지나가며, 공연한 소란만 궁에 남겼습니다.",
    },
  }),
  "kim-gwibi": createShortRoute({
    routeId: "kim-gwibi",
    name: "김귀비",
    image: img6,
    narrative:
      "냉궁의 공기는 싸늘했고, 김귀비는 어둠 속에서도 귀비의 위엄을 놓지 않은 채 당신을 내려다보았다.\n총애와는 멀어졌어도 그녀의 자존심만은 조금도 꺾이지 않은 듯했다.",
    quote: "폐하 어찌 빈첩에게 이럴 수 있사옵니까",
    primaryLabel: "차갑게 예를 갖춰 교지를 전한다",
    secondaryLabel: "폐명의 엄중함을 들먹인다",
    customDeath: kimGwibiEnding,
    primaryResult: {
      type: "gameover",
      name: "김귀비",
      customDeath: kimGwibiEnding,
    },
  }),
};
