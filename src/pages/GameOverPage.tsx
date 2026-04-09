import { useLocation, useNavigate } from "react-router-dom";
import GameOver from "@/components/GameOver";

const GameOverPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as { name?: string; customDeath?: { title: string; chinese: string; text: string } } | null;
  const name = state?.name || "알 수 없음";

  return <GameOver selectedName={name} customDeath={state?.customDeath} onRestart={() => navigate("/")} />;
};

export default GameOverPage;
