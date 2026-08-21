import { useEffect, useRef } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  playSound,
  SOUNDS,
  stopSound,
  TRUE_ENDING_MUSIC_REQUEST_KEY,
} from "@/lib/sounds";
import SuccessView from "@/screens/success/SuccessView";
import { concubines } from "@/screens/play/concubines";

const SuccessScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const name = (location.state as { name?: string } | null)?.name;
  const concubine = concubines.find((candidate) => candidate.name === name);
  const shouldPlayEndingMusicRef = useRef<boolean | null>(null);

  useEffect(() => {
    if (shouldPlayEndingMusicRef.current === null) {
      shouldPlayEndingMusicRef.current =
        window.sessionStorage.getItem(TRUE_ENDING_MUSIC_REQUEST_KEY) === "1";
      window.sessionStorage.removeItem(TRUE_ENDING_MUSIC_REQUEST_KEY);
    }

    if (!name || !concubine || !shouldPlayEndingMusicRef.current) return;

    playSound(SOUNDS.ending);
    return () => stopSound(SOUNDS.ending);
  }, [concubine, name]);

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
