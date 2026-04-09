import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import Play from "./pages/Play";
import AdventurePage from "./pages/AdventurePage";
import GameOverPage from "./pages/GameOverPage";
import SuccessPage from "./pages/SuccessPage";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/play" element={<Play />} />
      <Route path="/adventure" element={<AdventurePage />} />
      <Route path="/gameover" element={<GameOverPage />} />
      <Route path="/success" element={<SuccessPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
