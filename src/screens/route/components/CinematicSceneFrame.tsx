import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { copy } from "@/content/copy";

interface CinematicSceneFrameProps {
  background: ReactNode;
  chapter: string;
  children: ReactNode;
  actions?: ReactNode;
  contentClassName?: string;
}

const CinematicSceneFrame = ({
  background,
  chapter,
  children,
  actions,
  contentClassName = "",
}: CinematicSceneFrameProps) => (
  <main className="cinematic-scene">
    <div className="cinematic-scene__background">{background}</div>
    <div className="cinematic-scene__wash" />
    <div className="cinematic-scene__vignette" />

    <header className="cinematic-scene__header">
      <p className="cinematic-scene__chapter">
        <span aria-hidden="true">◇</span>
        {chapter}
      </p>
      <p className="cinematic-scene__brand">{copy.brand}</p>
    </header>

    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={`cinematic-scene__content ${contentClassName}`}
    >
      {children}
    </motion.section>
    {actions ? <footer className="cinematic-scene__actions">{actions}</footer> : null}
  </main>
);

export default CinematicSceneFrame;
