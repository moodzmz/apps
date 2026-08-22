import { motion } from "framer-motion";
import type { Concubine } from "@/screens/play/concubines";
import { copy } from "@/content/copy";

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
    className="ui-viewport-canvas fixed inset-0 z-30 flex flex-col bg-background bg-imperial-pattern"
  >
    <button
      type="button"
      onClick={onBack}
      className="cta-compact cta-label fixed left-4 top-5 z-20 bg-background/75 backdrop-blur-sm sm:left-8 sm:top-7"
    >
      {copy.detail.backButton}
    </button>

    <div className="ui-canvas-scroll mx-auto flex w-full max-w-2xl flex-1 flex-col">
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

      <section className="relative -mt-20 flex flex-1 flex-col px-6 pb-8 sm:-mt-24 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="mx-auto flex w-full max-w-xl flex-1 flex-col"
        >
          <p className="type-hanzi-eyebrow text-primary/80">{copy.detail.eyebrow}</p>
          <h1 className="type-page-title mt-2 text-primary text-shadow-gold">
            {concubine.name}
          </h1>
          <blockquote className="type-lead mt-4 border-l-2 border-primary/60 pl-4 text-foreground">
            {concubine.title}
          </blockquote>
          <div className="my-7 h-px w-full bg-gradient-to-r from-primary/55 via-primary/15 to-transparent" />
          <p className="type-body text-muted-foreground">
            {concubine.description}
          </p>

        </motion.div>
      </section>
    </div>
    <footer className="ui-canvas-action w-full">
      <div className="mx-auto max-w-xl">
        <button
          type="button"
          onClick={onChoose}
          className="cta-action cta-label max-w-none"
        >
          {copy.detail.chooseButton}
        </button>
      </div>
    </footer>
  </motion.main>
);

export default ConcubineDetailScreen;
