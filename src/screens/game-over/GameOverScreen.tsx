import { useEffect, useMemo } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { playSound, SOUNDS, stopSound } from "@/lib/sounds";
import GameOverView from "@/screens/game-over/GameOverView";
import {
  pickGameOverResult,
  type DeathInfo,
} from "@/screens/game-over/gameOverData";

const GameOverScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as
    | { name?: string; customDeath?: DeathInfo }
    | null;
  const name = state?.name;
  const result = useMemo(
    () => pickGameOverResult(state?.customDeath),
    [state?.customDeath],
  );

  useEffect(() => {
    if (!name) return;

    const sound = result.isNotBad ? SOUNDS.notbad : SOUNDS.gameover;
    playSound(sound);
    return () => stopSound(sound);
  }, [name, result.isNotBad]);

  if (!name) {
    return <Navigate to="/" replace />;
  }

  return (
    <GameOverView
      result={result}
      selectedName={name}
      customDeath={state?.customDeath}
      onReturnToIntro={() => navigate("/")}
    />
  );
};

export default GameOverScreen;
