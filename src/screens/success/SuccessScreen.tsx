import { useEffect } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { playSound, SOUNDS } from "@/lib/sounds";
import SuccessView from "@/screens/success/SuccessView";
import { concubines } from "@/screens/play/concubines";

const SuccessScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const name = (location.state as { name?: string } | null)?.name;
  const concubine = concubines.find((candidate) => candidate.name === name);

  useEffect(() => {
    playSound(SOUNDS.ending);
  }, []);

  if (!name || !concubine) {
    return <Navigate to="/play" replace />;
  }

  return (
    <SuccessView
      selectedName={name}
      image={concubine.image}
      onRestart={() => navigate("/play")}
    />
  );
};

export default SuccessScreen;
