import { motion } from "framer-motion";
import type { Concubine } from "@/screens/play/concubines";

interface ConcubineDetailScreenProps {
  concubine: Concubine;
  onBack: () => void;
  onChoose: () => void;
}

const ConcubineDetailScreen = ({
  concubine,
  onBack,
  onChoose,
}: ConcubineDetailScreenProps) => (
  <motion.main
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-30 overflow-y-auto bg-background bg-imperial-pattern"
  >
    <button
      type="button"
      onClick={onBack}
      className="cta-label fixed left-4 top-5 z-20 border border-primary/45 bg-background/75 px-4 py-2 text-sm text-primary backdrop-blur-sm transition-colors hover:bg-primary/10 sm:left-8 sm:top-7"
    >
      돌아가기
    </button>

    <div className="mx-auto flex min-h-screen max-w-2xl flex-col">
      <section className="relative h-[48dvh] min-h-[330px] overflow-hidden sm:h-[54dvh]">
        <img
          src={concubine.image}
          alt={concubine.name}
          className={`h-full w-full object-cover object-top ${
            concubine.grayscale ? "grayscale contrast-110 brightness-90" : ""
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-black/25" />
        {concubine.status && (
          <p className="absolute right-5 top-6 border border-primary/35 bg-background/65 px-3 py-1.5 text-xs tracking-[0.16em] text-muted-foreground backdrop-blur-sm sm:right-8 sm:top-8">
            {concubine.status}
          </p>
        )}
      </section>

      <section className="relative -mt-20 flex flex-1 flex-col px-6 pb-10 sm:-mt-24 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="mx-auto flex w-full max-w-xl flex-1 flex-col"
        >
          <p className="text-sm tracking-[0.24em] text-primary/80">後宮</p>
          <h1 className="mt-2 text-4xl text-primary text-shadow-gold sm:text-5xl">
            {concubine.name}
          </h1>
          <p className="mt-4 border-l-2 border-primary/60 pl-4 text-lg leading-[1.8] text-foreground sm:text-xl">
            {concubine.title}
          </p>
          <div className="my-7 h-px w-full bg-gradient-to-r from-primary/55 via-primary/15 to-transparent" />
          <p className="text-base leading-[2] text-muted-foreground sm:text-lg">
            {concubine.description}
          </p>

          <div className="mt-auto pt-10">
            <button
              type="button"
              onClick={onChoose}
              className="cta-label w-full border-2 border-primary/55 bg-background/60 px-6 py-4 text-xl text-primary transition-colors hover:bg-primary/10 sm:text-2xl"
            >
              이 후궁을 모신다
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  </motion.main>
);

export default ConcubineDetailScreen;
