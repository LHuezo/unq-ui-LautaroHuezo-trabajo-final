import { useState } from "react";
import { Link } from "react-router-dom";
import { clearLeaderboard, getLeaderboard } from "../services/gameStorage";
import "../styles/leaderboard.css";

export const LeaderboardPage = () => {
  const [entries, setEntries] = useState(() => getLeaderboard());

  const handleClear = () => {
    clearLeaderboard();
    setEntries([]);
  };

  return (
    <main className="ranking-pantalla">
      <h1>Ranking - Top 10</h1>

      {entries.length === 0 ? (
        <p className="ranking-vacio">
          Todavía no hay puntajes guardados en el Top 10.
        </p>
      ) : (
        <div className="ranking-tabla-wrapper">
          <table className="ranking-tabla">
            <thead>
              <tr>
                <th>#</th>
                <th>Jugador</th>
                <th>Puntaje</th>
                <th>Palabras</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr key={entry.id ?? `${entry.name}-${index}`}>
                  <td>{index + 1}</td>
                  <td>{entry.name}</td>
                  <td>{entry.score}</td>
                  <td>{entry.wordsCount ?? "-"}</td>
                  <td>{entry.date ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="ranking-acciones">
        <Link to="/">Volver al juego</Link>
        {entries.length > 0 && (
          <button
            className="ranking-borrar-btn"
            type="button"
            onClick={handleClear}
          >
            Borrar ranking
          </button>
        )}
      </div>
    </main>
  );
};