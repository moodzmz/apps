import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navigate, useNavigate } from "react-router-dom";
import { playSound, SOUNDS } from "@/lib/sounds";
import { concubines } from "@/screens/play/concubines";
import CinematicSceneFrame from "@/screens/route/components/CinematicSceneFrame";
import OrnateChoiceButton from "@/screens/route/components/OrnateChoiceButton";
import type {
  ScriptedRouteAction,
  ScriptedRouteConfig,
} from "@/screens/route/concubine-routes";
import { copy } from "@/content/copy";

interface ScriptedRouteScreenProps {
  route: ScriptedRouteConfig;
}

const ScriptedRouteScreen = ({ route }: ScriptedRouteScreenProps) => {
  const navigate = useNavigate();
  const [currentSceneId, setCurrentSceneId] = useState(route.initialSceneId);
  const scenesById = useMemo(
    () => new Map(route.scenes.map((scene) => [scene.id, scene])),
    [route.scenes],
  );
  const currentScene = scenesById.get(currentSceneId);

  if (!currentScene) {
    return <Navigate to="/play" replace />;
  }

  const handleAction = (action: ScriptedRouteAction) => {
    playSound(SOUNDS.click);

    if (action.nextSceneId) {
      setCurrentSceneId(action.nextSceneId);
      return;
    }

    const concubine = concubines.find(
      (candidate) => candidate.routeId === route.routeId,
    );

    if (!action.result || !concubine) {
      navigate("/play");
      return;
    }

    navigate("/arrival", {
      state: {
        concubine,
        result: action.result,
      },
    });
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentScene.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.58 }}
      >
        <CinematicSceneFrame
          chapter={copy.routes.chapter}
          background={
            currentScene.video ? (
              <>
                <img
                  src={currentScene.image}
                  alt=""
                  className="absolute inset-0 scale-110 object-cover object-top opacity-55 blur-xl"
                />
                <video
                  src={currentScene.video}
                  poster={currentScene.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={copy.routes.actionAriaLabel(currentScene.imageAlt)}
                  className="absolute inset-0 object-cover sm:object-contain"
                />
              </>
            ) : (
              <img
                src={currentScene.image}
                alt={currentScene.imageAlt}
                className="object-top"
              />
            )
          }
          actions={
            <div className="cinematic-choices">
              {currentScene.actions
                .filter((action) => !action.hidden)
                .map((action) => (
                  <OrnateChoiceButton
                    key={action.label}
                    label={action.label}
                    onClick={() => handleAction(action)}
                  />
                ))}
            </div>
          }
        >
          <div className="cinematic-copy">
            {currentScene.overline ? (
              <p className="type-hanzi-eyebrow mb-2 text-primary/70">
                {currentScene.overline}
              </p>
            ) : null}
            <h1 className="type-section-title cinematic-quote mb-3">
              {route.name}
            </h1>
            <p className="type-body cinematic-narrative whitespace-pre-line break-keep">
              {currentScene.narrative}
            </p>
            {currentScene.quote ? (
              <blockquote className="type-lead cinematic-quote mt-3 whitespace-pre-line break-keep">
                “{currentScene.quote}”
              </blockquote>
            ) : null}

          </div>
        </CinematicSceneFrame>
      </motion.div>
    </AnimatePresence>
  );
};

export default ScriptedRouteScreen;
