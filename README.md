# 녹두패: 운명의 명부

청나라풍 궁중 선택형 웹게임입니다. 플레이어는 신참 내시가 되어 후궁들 사이에서 황제가 원하는 인물을 가려내고, 각 후궁별 루트를 진행하게 됩니다.

## 실행

```sh
npm install
npm run dev
```

## 폴더 구조

프로젝트는 화면 기준으로 정리되어 있습니다.

```text
src/
  assets/      이미지 리소스
  lib/         공용 사운드 유틸
  screens/     화면별 코드
```

각 화면 폴더 안에는 그 화면에서만 쓰는 컴포넌트와 데이터가 함께 들어 있습니다.

## 주요 화면

- `src/screens/index` : 시작 화면
- `src/screens/play` : 후궁 선택 화면
- `src/screens/route` : 후궁별 루트 진행 화면
- `src/screens/game-over` : 실패 화면
- `src/screens/success` : 성공 화면
