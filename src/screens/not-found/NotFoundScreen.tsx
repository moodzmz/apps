import { Link } from "react-router-dom";
import { copy } from "@/content/copy";

const NotFoundScreen = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background bg-imperial-pattern px-6 text-center">
      <div className="h-20 w-px bg-gradient-to-b from-transparent to-primary/55" />
      <h1 className="type-hanzi-display mt-8 text-primary/80 text-shadow-gold">
        迷路
      </h1>
      <h2 className="type-section-title mt-5 text-foreground">{copy.notFound.title}</h2>
      <p className="type-body mt-4 text-muted-foreground">
        {copy.notFound.description}
      </p>
      <Link
        to="/play"
        className="cta-action cta-label mt-10"
      >
        {copy.notFound.returnButton}
      </Link>
      <div className="mt-8 h-20 w-px bg-gradient-to-t from-transparent to-primary/55" />
    </main>
  );
};

export default NotFoundScreen;
