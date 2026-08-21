import { Link } from "react-router-dom";

const NotFoundScreen = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background bg-imperial-pattern px-6 text-center">
      <div className="w-px h-20 bg-gradient-to-b from-transparent to-primary/55" />
      <p className="mt-8 font-title text-7xl text-primary/80 text-shadow-gold sm:text-8xl">
        迷路
      </p>
      <p className="mt-5 text-2xl text-foreground sm:text-3xl">길을 잃었습니다</p>
      <p className="mt-4 text-base leading-[1.9] text-muted-foreground">
          이 길 끝에는 찾으시는 전각이 없습니다.
        </p>
      <Link
        to="/play"
        className="cta-label mt-10 border border-primary/45 px-8 py-3 text-lg text-primary transition-colors hover:bg-primary/10"
      >
        명부로 돌아가기
      </Link>
      <div className="mt-8 w-px h-20 bg-gradient-to-t from-transparent to-primary/55" />
    </main>
  );
};

export default NotFoundScreen;
