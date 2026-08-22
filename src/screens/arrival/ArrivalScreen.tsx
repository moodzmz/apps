import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { getObjectParticle } from "@/lib/korean";
import { TRUE_ENDING_MUSIC_REQUEST_KEY } from "@/lib/sounds";
import ConcubineVideoScreen from "@/screens/play/ConcubineVideoScreen";
import type { Concubine } from "@/screens/play/concubines";
import type { RouteResult } from "@/screens/route/concubine-routes";
import { copy } from "@/content/copy";

interface ArrivalState {
  concubine?: Concubine;
  result?: RouteResult;
}

const ArrivalScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as ArrivalState | null;
  const concubine = state?.concubine;
  const result = state?.result;

  if (!concubine || !result) {
    return <Navigate to="/play" replace />;
  }

  const finish = () => {
    if (result.type === "success") {
      window.sessionStorage.setItem(TRUE_ENDING_MUSIC_REQUEST_KEY, "1");
      navigate("/success", { state: { name: result.name } });
      return;
    }

    navigate("/gameover", {
      state: {
        name: result.name,
        customDeath: result.customDeath,
      },
    });
  };

  return (
    <ConcubineVideoScreen
      concubine={concubine}
      caption={copy.video.arrivalCaption(
        concubine.name,
        getObjectParticle(concubine.name),
      )}
      onComplete={finish}
    />
  );
};

export default ArrivalScreen;
