import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import IndexScreen from "./screens/index/IndexScreen";
import PlayScreen from "./screens/play/PlayScreen";
import RouteScreen from "./screens/route/RouteScreen";
import GameOverScreen from "./screens/game-over/GameOverScreen";
import SuccessScreen from "./screens/success/SuccessScreen";
import ArrivalScreen from "./screens/arrival/ArrivalScreen";
import NotFoundScreen from "./screens/not-found/NotFoundScreen";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<IndexScreen />} />
      <Route path="/play" element={<PlayScreen />} />
      <Route path="/route/:routeId" element={<RouteScreen />} />
      <Route path="/arrival" element={<ArrivalScreen />} />
      <Route
        path="/adventure"
        element={<Navigate to="/route/yi-gwibi" replace />}
      />
      <Route path="/gameover" element={<GameOverScreen />} />
      <Route path="/success" element={<SuccessScreen />} />
      <Route path="*" element={<NotFoundScreen />} />
    </Routes>
  </BrowserRouter>
);

export default App;
