import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import GameSuccess from "@/components/GameSuccess";
import { playSound, SOUNDS } from "@/lib/sounds";

const SuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const name = (location.state as { name?: string })?.name || "알 수 없음";

  useEffect(() => {
    playSound(SOUNDS.ending);
  }, []);

  return <GameSuccess selectedName={name} onRestart={() => navigate("/")} />;
};

export default SuccessPage;
