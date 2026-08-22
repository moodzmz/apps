import type { ComponentType } from "react";
import YiGwibiRouteScreen from "@/screens/route/YiGwibiRouteScreen";
import img1 from "@/assets/concubine-1-changpao.jpg";
import img2 from "@/assets/concubine-2-changpao.jpg";
import img3 from "@/assets/concubine-3-changpao.jpg";
import img4 from "@/assets/concubine-4-changpao.jpg";
import img5 from "@/assets/concubine-5-changpao.jpg";
import heoSangjaeVideo from "@/assets/routes/heo-sangjae.mp4";
import iSangjaeVideo from "@/assets/routes/i-sangjae.mp4";
import jangBinVideo from "@/assets/routes/jang-bin.mp4";
import jeongDabeungVideo from "@/assets/routes/jeong-dabeung.mp4";
import junBinVideo from "@/assets/routes/jun-bin.mp4";
import kimGwibiVideo from "@/assets/routes/kim-guibee.mp4";
import { endingImages, type DeathInfo } from "@/screens/game-over/gameOverData";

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
  video?: string;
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

interface EndingRouteConfig {
  kind: "ending";
  routeId: string;
  name: string;
  result: RouteResult;
}

export type ConcubineRouteConfig =
  | ScriptedRouteConfig
  | CustomRouteConfig
  | EndingRouteConfig;

const returnToCourt = (name: string): RouteResult => ({
  type: "gameover",
  name,
});

const createShortRoute = ({
  routeId,
  name,
  image,
  video,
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
  video?: string;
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
      video,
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

const kimGwibiEnding: DeathInfo = {
  title: "냉궁의 진노",
  chinese: "冷宮震怒",
  image: endingImages.coldPalaceFury,
  video: kimGwibiVideo,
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
    video: jangBinVideo,
    narrative:
      "장빈의 궁에 들자, 먼지 한 점 없이 닦인 병장기와 오래된 휘장이 먼저 눈에 들어왔다.\n그녀는 이미 황제의 마음이 자신에게서 떠났음을 알고 있었으나, 끝내 예를 잃지 않은 채 당신을 맞이했다.",
    quote: "예전처럼 다시 한 번만 저를 봐주시옵소서.",
    // Keep this route and ending data ready for a later branch expansion.
    hideSecondaryAction: true,
    customDeath: {
      title: "창끝의 화",
      chinese: "槍端之禍",
      text: "장빈은 말없이 창끝을 내려다보더니, 당신의 무례를 더는 참지 않았습니다.\n한 걸음 잘못 내디딘 순간, 서늘한 창끝이 목전에 닿았습니다.",
    },
  }),
  "jun-bin": createShortRoute({
    routeId: "jun-bin",
    name: "준빈",
    image: img2,
    video: junBinVideo,
    narrative:
      "준빈의 처소에는 은은한 탕약 냄새가 감돌았다.\n그녀는 오래전부터 이 순간을 기다려 온 듯 차분히 당신의 전갈을 들었다.",
    quote: "따뜻한 탕약처럼 곁을 데워드리겠사옵니다.",
    customDeath: {
      title: "약탕의 실수",
      chinese: "藥湯之失",
      text: "준빈을 재촉하던 손길이 약탕 그릇을 건드렸습니다.\n뜨거운 탕약이 비단 위로 쏟아지자 궁인들의 비명이 터졌고, 그 책임은 고스란히 당신에게 돌아왔습니다.",
    },
  }),
  "jeong-dabeung": createShortRoute({
    routeId: "jeong-dabeung",
    name: "정답응",
    image: img3,
    video: jeongDabeungVideo,
    narrative:
      "정답응의 처소 앞에는 아직 따끈한 야참 냄새가 감돌았다.\n당신을 본 그녀는 반가운 듯 눈을 반짝였으나, 황명을 전해 듣고도 관심은 야참상에 머물러 있었다.",
    quote: "시침도 좋지만…… 먼저 야참은 어떠하옵니까?",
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
    video: iSangjaeVideo,
    narrative:
      "한참을 기다린 끝에야 이상재가 처소의 문을 반쯤 열었다.\n그녀는 무심한 눈길로 당신을 바라보았다. 황명이라는 말에도 조금도 동요하지 않았다.",
    quote: "폐하께서 정녕 본궁을 찾으셨다면 따르겠다. 아니라면 이만 물러가라.",
    customDeath: {
      title: "문전박대",
      chinese: "閉門逐客",
      text: "재촉하는 소리에 문이 완전히 닫혀 버렸습니다.\n문틈에 손을 끼인 채 쓰러진 당신에게는 폐하의 차가운 문책까지 내려졌습니다.",
    },
  }),
  "heo-sangjae": createShortRoute({
    routeId: "heo-sangjae",
    name: "허상재",
    image: img5,
    video: heoSangjaeVideo,
    narrative:
      "허상재의 처소에서는 늦은 밤에도 현과 비파 소리가 그치지 않았다.\n그녀는 음악을 멈추며 웃었지만, 그 미소에는 황제를 향한 그리움보다 가락의 흥취가 더 짙게 남아 있었다.",
    quote: "오늘 밤은 악기 대신 제 마음을 들려드리겠사옵니다.",
    customDeath: {
      title: "악률의 파문",
      chinese: "樂律之禍",
      text: "허상재를 다그치던 순간, 줄 하나가 사납게 끊어졌습니다.\n날카로운 줄끝이 뺨을 스쳤고, 처소 안에는 비명과 소란이 번졌습니다.",
    },
  }),
  "kim-gwibi": {
    kind: "ending",
    routeId: "kim-gwibi",
    name: "김귀비",
    result: {
      type: "gameover",
      name: "김귀비",
      customDeath: kimGwibiEnding,
    },
  },
};
