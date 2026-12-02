import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  consumeLastGameResult,
  getLeaderboard,
  qualifiesForTop10,
  saveScoreToLeaderboard,
} from "../services/gameStorage";
import "../styles/juegoTerminado.css";

export const JuegoTerminado = () => {
  const navigate = useNavigate();

  const [gameResult] = useState(() => consumeLastGameResult());
  const [playerName, setPlayerName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!gameResult) {
      navigate("/", { replace: true });
    }
  }, [gameResult, navigate]);

  if (!gameResult) {
    return null;
  }

  const { score, usedWords } = gameResult;
  const currentLeaderboard = getLeaderboard();
  const canEnterLeaderboard = qualifiesForTop10(score, currentLeaderboard);

  const handleSaveScore = (e) => {
    e.preventDefault();
    const cleanName = playerName.trim();

    if (!cleanName) {
      setErrorMsg("Escribí tu nombre para guardar el puntaje.");
      return;
    }

    saveScoreToLeaderboard({
      name: cleanName,
      score,
      wordsCount: usedWords.length,
    });

    setErrorMsg("");
    navigate("/leaderboard");
  };

  return (
    <main className="fin-pantalla">
      <h1>El juego se terminó</h1>

      <section className="fin-resumen">
        <p className="fin-puntaje-destacado">Puntaje final: {score}</p>
        <p className="fin-palabras">
          <strong>Palabras usadas:</strong> {usedWords.length}
        </p>
      </section>

      {canEnterLeaderboard ? (
        <section className="top10-box">
          <h2>¡Entraste al Top 10!</h2>
          <form className="top10-form" onSubmit={handleSaveScore}>
            <label htmlFor="player-name">Tu nombre:</label>
            <input
              id="player-name"
              className="top10-input"
              type="text"
              maxLength={20}
              value={playerName}
              onChange={(e) => {
                setPlayerName(e.target.value);
                if (errorMsg) setErrorMsg("");
              }}
              placeholder="Ej: Lautaro"
            />
            <button className="top10-submit" type="submit">
              Guardar en ranking
            </button>
          </form>
          {errorMsg && (
            <p className="fin-error" role="alert">
              {errorMsg}
            </p>
          )}
        </section>
      ) : (
        <p className="fin-sin-cupo">
          {score > 0
            ? "Tu puntaje no alcanzó para entrar al Top 10 esta vez."
            : "Sumá puntos en la próxima partida para entrar al Top 10."}
        </p>
      )}

      <div className="fin-acciones">
        <Link to="/">Jugar de nuevo</Link>
        <Link to="/leaderboard">Ver ranking</Link>
      </div>
    </main>
  );
};