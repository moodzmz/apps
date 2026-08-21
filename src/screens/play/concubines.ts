import img1 from "@/assets/concubine-1-changpao.jpg";
import img2 from "@/assets/concubine-2-changpao.jpg";
import img3 from "@/assets/concubine-3-changpao.jpg";
import img4 from "@/assets/concubine-4-changpao.jpg";
import img5 from "@/assets/concubine-5-changpao.jpg";
import img6 from "@/assets/concubine-6-changpao.jpg";
import img7 from "@/assets/concubine-7-changpao.jpg";

export interface Concubine {
  id: number;
  name: string;
  title: string;
  description: string;
  image: string;
  // Add an MP4 path here when an individual cinematic is ready.
  videoSrc?: string;
  routeId: string;
  routeType?: "main" | "side";
  status?: string;
  grayscale?: boolean;
}

export const concubines: Concubine[] = [
  {
    id: 1,
    name: "장빈",
    title: "예전처럼 다시 한 번만 저를 봐주시옵소서.",
    description:
      "단정하고 기품 있는 성품의 후궁으로, 연무에 능해 입궁한 뒤 한동안 황제의 총애를 받았다. 그러나 한때의 총애는 이제 식어, 그녀의 궁에는 예전과 같은 영화가 남아 있지 않다.",
    image: img1,
    routeId: "jang-bin",
    routeType: "side",
  },
  {
    id: 2,
    name: "준빈",
    title: "따뜻한 탕약처럼 곁을 데워드리겠사옵니다.",
    description:
      "황제와 나이 차가 가장 큰 후궁으로, 말없이 곁을 지키며 세심하게 살피는 온화한 여인이다. 폐하의 탄신을 가장 먼저 축하하려 했으나 뜻을 이루지 못해, 지금도 그날의 일이 궁중에 회자된다.",
    image: img2,
    routeId: "jun-bin",
    routeType: "side",
  },
  {
    id: 3,
    name: "정답응",
    title: "시침도 좋지만…… 먼저 야참은 어떠하옵니까?",
    description:
      "갓 입궁한 어린 후궁으로, 수줍은 미소와 앳된 얼굴로 궁인들의 눈길을 끈다. 그러나 정작 시침을 앞두고 야참부터 찾는 바람에, 아직 한 번도 황제를 가까이 모신 적이 없다.",
    image: img3,
    routeId: "jeong-dabeung",
    routeType: "side",
  },
  {
    id: 4,
    name: "이상재",
    title: "폐하께서 정녕 본궁을 찾으셨다면 따르겠다. 아니라면 이만 물러가라.",
    description:
      "남들 앞에 나서기보다 홀로 지내기를 즐기는 후궁으로, 좀처럼 처소 밖으로 모습을 드러내지 않는다. 내명부 안에서도 그녀를 둘러싼 이야기는 많으나, 그 속내를 아는 이는 거의 없다.",
    image: img4,
    routeId: "i-sangjae",
    routeType: "side",
  },
  {
    id: 5,
    name: "허상재",
    title: "오늘 밤은 악기 대신 제 마음을 들려드리겠사옵니다.",
    description:
      "입궁 전부터 가무와 풍류에 이름 높았던 여인으로, 특히 노래와 악률에 빼어난 재주를 지녔다. 입궁한 뒤에도 그녀의 처소에서는 음악이 끊이지 않아, 궁인들은 그곳이 늘 소란하다고 수군댄다.",
    image: img5,
    routeId: "heo-sangjae",
    routeType: "side",
  },
  {
    id: 6,
    name: "김귀비",
    title: "폐하, 어찌 빈첩에게 이러실 수 있사옵니까.",
    description:
      "황제의 조모 기침일황후의 질녀로, 명문가의 후광 속에 입궁하자마자 귀비의 자리에 올랐다. 막강한 가문을 등에 업었으나, 입궁한 이래 그녀의 명패는 단 한 번도 뒤집히지 않았다. 사소한 일에도 주변 사람들을 가혹하게 다스린 탓에 끝내 냉궁에 유폐되었다.",
    image: img6,
    routeId: "kim-gwibi",
    routeType: "side",
    status: "냉궁 유폐 중",
    grayscale: true,
  },
  {
    id: 7,
    name: "이귀비",
    title: "그날의 입맞춤을 아직도 잊지 못하였사옵니다.",
    description:
      "처음 입궁하던 날 폐하께서 친히 마중 나가 입을 맞추었다고 전해지는 여인이다. 황귀비 책봉을 앞두었으나 김귀비 가문의 반대로 뜻을 이루지 못해, 지금은 불당에 머물며 기도를 올리고 있다.",
    image: img7,
    routeId: "yi-gwibi",
    routeType: "main",
  },
];
