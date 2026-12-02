import { Link } from "react-router-dom";
import { getLeaderboard } from "../services/gameStorage";
import "../styles/leaderboard.css";

export const LeaderboardPage = () => {
  const entries = [...getLeaderboard()]
    .sort((a, b) => Number(b.score ?? 0) - Number(a.score ?? 0))
    .slice(0, 10);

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
                <th className="col-extra">Palabras</th>
                <th className="col-extra">Fecha</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr key={entry.id ?? `${entry.name}-${index}`}>
                  <td>{index + 1}</td>
                  <td>{entry.name}</td>
                  <td>{entry.score}</td>
                  <td className="col-extra">{entry.wordsCount ?? "-"}</td>
                  <td className="col-extra">{entry.date ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="ranking-acciones">
        <Link to="/">Volver al juego</Link>
      </div>
    </main>
  );
};