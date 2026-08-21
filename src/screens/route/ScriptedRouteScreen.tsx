import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navigate, useNavigate } from "react-router-dom";
import { playSound, SOUNDS } from "@/lib/sounds";
import { concubines } from "@/screens/play/concubines";
import type {
  ScriptedRouteAction,
  ScriptedRouteConfig,
  ScriptedRouteScene,
} from "@/screens/route/concubine-routes";

interface ScriptedRouteScreenProps {
  route: ScriptedRouteConfig;
}

const ChoiceButton = ({
  action,
  onClick,
}: {
  action: ScriptedRouteAction;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className="cta-label w-full max-w-sm border-2 border-primary/50 px-6 py-3 text-base text-primary transition-colors hover:bg-primary/10 sm:text-lg"
  >
    {action.label}
  </button>
);

const SceneCard = ({ scene }: { scene: ScriptedRouteScene }) => (
  <>
    <div className="mb-8 text-left sm:mb-10">
      {scene.overline ? (
        <p className="mb-3 text-sm tracking-[0.24em] text-primary/70 sm:text-base">
          {scene.overline}
        </p>
      ) : null}
      <p className="whitespace-pre-line text-base leading-[2] text-muted-foreground sm:text-lg">
        {scene.narrative}
      </p>
      {scene.quote ? (
        <div className="mt-7 border-l-2 border-primary/55 pl-5 sm:mt-8">
          <p className="whitespace-pre-line text-lg leading-[1.8] text-foreground sm:text-xl">
            “{scene.quote}”
          </p>
        </div>
      ) : null}
    </div>
  </>
);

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
    <main className="min-h-screen overflow-y-auto bg-background bg-imperial-pattern">
      <div className="mx-auto min-h-screen max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45 }}
            className="flex min-h-screen w-full flex-col"
          >
            <section className="relative h-[48dvh] min-h-[330px] overflow-hidden sm:h-[54dvh]">
              <img
                src={currentScene.image}
                alt={currentScene.imageAlt}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-black/25" />
            </section>

            <section className="relative -mt-20 flex flex-1 flex-col px-6 pb-10 sm:-mt-24 sm:px-10">
              <div className="mx-auto flex w-full max-w-xl flex-1 flex-col">
                <p className="mb-3 text-sm tracking-[0.24em] text-primary/75">
                  傳旨
                </p>
                <SceneCard scene={currentScene} />

                <div className="mt-auto flex flex-col items-center gap-3 pt-2">
                  {currentScene.actions
                    .filter((action) => !action.hidden)
                    .map((action) => (
                      <ChoiceButton
                        key={action.label}
                        action={action}
                        onClick={() => handleAction(action)}
                      />
                    ))}
                </div>
              </div>
            </section>
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
};

export default ScriptedRouteScreen;
