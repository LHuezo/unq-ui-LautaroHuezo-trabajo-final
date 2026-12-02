import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { validateWord } from "../services/word";
import { saveLastGameResult } from "../services/gameStorage";
import "../styles/juego.css";

const TURN_SECONDS = 15;

export const Juego = () => {
  const navigate = useNavigate();

  const [hasStarted, setHasStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [usedWords, setUsedWords] = useState([]);
  const [currentWord, setCurrentWord] = useState("");
  const [timeLeft, setTimeLeft] = useState(TURN_SECONDS);
  const [errorMsg, setErrorMsg] = useState("");
  const [isChecking, setIsChecking] = useState(false);

  const hasTimerStarted = hasStarted && usedWords.length > 0;
  const lastWord = usedWords.length > 0 ? usedWords[usedWords.length - 1] : null;
  const requiredLetter = lastWord ? lastWord[lastWord.length - 1] : null;

  const handleStartGame = () => {
    localStorage.removeItem("lastGameResult");
    setScore(0);
    setUsedWords([]);
    setCurrentWord("");
    setTimeLeft(TURN_SECONDS);
    setErrorMsg("");
    setIsChecking(false);
    setHasStarted(true);
  };

  useEffect(() => {
    if (!hasTimerStarted || isChecking) return;

    if (timeLeft <= 0) {
      saveLastGameResult({ score, usedWords });
      navigate("/juego-finalizado", { replace: true });
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [hasTimerStarted, timeLeft, isChecking, navigate, score, usedWords]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!hasStarted || isChecking) return;

    const cleanWord = currentWord.trim().toLowerCase();

    if (!cleanWord) {
      setErrorMsg("Escribí una palabra antes de enviar.");
      return;
    }

    if (usedWords.includes(cleanWord)) {
      setErrorMsg("La palabra ya fue utilizada.");
      return;
    }

    if (requiredLetter && cleanWord[0] !== requiredLetter) {
      setErrorMsg(
        `La palabra no respeta la regla de encadenamiento (debe empezar con "${requiredLetter.toUpperCase()}").`
      );
      return;
    }

    setIsChecking(true);
    setErrorMsg("");

    try {
      const apiResponse = await validateWord(cleanWord);
      const exists = Boolean(apiResponse?.data?.exists ?? apiResponse?.exists);

      if (!exists) {
        setErrorMsg("La palabra no existe.");
        return;
      }

      setScore((prev) => prev + cleanWord.length);
      setUsedWords((prev) => [...prev, cleanWord]);
      setCurrentWord("");
      setTimeLeft(TURN_SECONDS);
    } catch (error) {
      const apiError = error?.response?.data?.error;
      setErrorMsg(
        apiError
          ? `No se pudo validar la palabra (${apiError}).`
          : "Error de conexión al validar la palabra. Intentá nuevamente."
      );
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <main className="juego-pantalla">
      <header className="juego-header">
        <h1>Cadena de Palabras</h1>
        <Link className="juego-link" to="/leaderboard">
          Ver ranking
        </Link>
      </header>

      <section className="juego-stats" aria-label="Estado de la partida">
        <div className="stat-card">
          <span className="stat-label">Puntaje</span>
          <strong className="stat-value">{score}</strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">Tiempo restante</span>
          <strong className="stat-value">{timeLeft}s</strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">Letra requerida</span>
          <strong className="stat-value">
            {requiredLetter ? requiredLetter.toUpperCase() : "Cualquiera"}
          </strong>
        </div>
      </section>

      {!hasStarted ? (
        <section className="juego-inicio">
          <p>
            Presioná el botón para habilitar el tablero. El cronómetro de 15 segundos
            comenzará cuando ingreses tu primera palabra válida.
          </p>
          <button
            className="juego-btn"
            type="button"
            onClick={handleStartGame}
          >
            Iniciar juego
          </button>
        </section>
      ) : (
        <form className="juego-form" onSubmit={handleSubmit}>
          <input
            className="juego-input"
            type="text"
            value={currentWord}
            onChange={(e) => {
              setCurrentWord(e.target.value);
              if (errorMsg) setErrorMsg("");
            }}
            placeholder={
              requiredLetter
                ? `Palabra que empiece con "${requiredLetter.toUpperCase()}"...`
                : "Escribí la primera palabra..."
            }
            disabled={isChecking}
            autoFocus
          />
          <button className="juego-btn" type="submit" disabled={isChecking}>
            {isChecking ? "Validando..." : "Enviar"}
          </button>
        </form>
      )}

      {errorMsg && (
        <p className="juego-feedback juego-feedback--error" role="alert">
          {errorMsg}
        </p>
      )}

      <section className="palabras-seccion">
        <h2>Palabras usadas ({usedWords.length})</h2>
        {usedWords.length === 0 ? (
          <p className="palabras-vacio">Todavía no ingresaste ninguna palabra válida.</p>
        ) : (
          <ul className="palabras-lista">
            {usedWords.map((word) => (
              <li className="palabra-chip" key={word}>
                {word} <span>(+{word.length} pts)</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
};