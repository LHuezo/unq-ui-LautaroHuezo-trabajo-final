import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { JuegoTerminado } from "./pages/juegoTerminado";
import { LeaderboardPage } from "./pages/leaderboard";
import { Juego } from "./pages/Juego";

export const App = () => {
  return (

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Juego />} />
          <Route path="/juego-finalizado" element={<JuegoTerminado />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} /> 
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
  );
};