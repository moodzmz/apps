import { useEffect, useMemo } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { playSound, SOUNDS } from "@/lib/sounds";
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
    playSound(result.isNotBad ? SOUNDS.notbad : SOUNDS.gameover);
  }, [result.isNotBad]);

  if (!name) {
    return <Navigate to="/play" replace />;
  }

  return (
    <GameOverView
      result={result}
      selectedName={name}
      customDeath={state?.customDeath}
      onRestart={() => navigate("/play")}
    />
  );
};

export default GameOverScreen;
