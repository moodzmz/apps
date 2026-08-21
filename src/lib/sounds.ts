export const SOUNDS = {
  click: "/sounds/game_click.mp3",
  opening: "/sounds/game_opening.mp3",
  gameover: "/sounds/game_over.mp3",
  notbad: "/sounds/game_notbad.mp3",
  ending: "/sounds/game_ending.mp3",
} as const;

export const TRUE_ENDING_MUSIC_REQUEST_KEY = "true-ending-music-request";

const audioCache: Record<string, HTMLAudioElement> = {};

export const preloadSounds = (): Promise<void[]> => {
  const promises = Object.values(SOUNDS).map(
    (src) =>
      new Promise<void>((resolve) => {
        if (audioCache[src]) {
          resolve();
          return;
        }
        const audio = new Audio(src);
        audio.preload = "auto";
        audio.addEventListener("canplaythrough", () => {
          audioCache[src] = audio;
          resolve();
        }, { once: true });
        audio.addEventListener("error", () => resolve(), { once: true });
        audio.load();
      })
  );
  return Promise.all(promises);
};

export const playSound = (src: string) => {
  try {
    const cached = audioCache[src];
    if (cached) {
      cached.currentTime = 0;
      cached.volume = 1.0;
      cached.play().catch((e) => console.warn("Sound play failed:", e));
    } else {
      const audio = new Audio(src);
      audio.volume = 1.0;
      audio.play().catch((e) => console.warn("Sound play failed:", e));
      audioCache[src] = audio;
    }
  } catch (e) {
    console.warn("Sound error:", e);
  }
};

export const stopSound = (src: string) => {
  const audio = audioCache[src];
  if (!audio) return;

  audio.pause();
  audio.currentTime = 0;
};
