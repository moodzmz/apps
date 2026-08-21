import { Navigate, useLocation, useNavigate } from "react-router-dom";
import ConcubineVideoScreen from "@/screens/play/ConcubineVideoScreen";
import type { Concubine } from "@/screens/play/concubines";
import type { RouteResult } from "@/screens/route/concubine-routes";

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
      caption={`${concubine.name}을 모시고, 양심전으로 향한다.`}
      onComplete={finish}
    />
  );
};

export default ArrivalScreen;
