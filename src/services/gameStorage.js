const LEADERBOARD_KEY = "wordChainLeaderboard";
const LAST_GAME_KEY = "lastGameResult";
const MAX_ENTRIES = 10;

export const saveLastGameResult = (result) => {
  localStorage.setItem(
    LAST_GAME_KEY,
    JSON.stringify({
      ...result,
      finishedByTimer: true,
      consumed: false,
    })
  );
};

export const consumeLastGameResult = () => {
  try {
    const raw = localStorage.getItem(LAST_GAME_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.finishedByTimer || parsed.consumed) {
      return null;
    }

    localStorage.setItem(
      LAST_GAME_KEY,
      JSON.stringify({
        ...parsed,
        consumed: true,
      })
    );

    return {
      score: Number(parsed?.score ?? 0),
      usedWords: Array.isArray(parsed?.usedWords) ? parsed.usedWords : [],
    };
  } catch {
    return null;
  }
};

export const getLeaderboard = () => {
  try {
    const raw = localStorage.getItem(LEADERBOARD_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const qualifiesForTop10 = (score, leaderboard) => {
  if (score <= 0) return false;
  if (leaderboard.length < MAX_ENTRIES) return true;
  const lowestScore = Math.min(...leaderboard.map((item) => Number(item.score ?? 0)));
  return score > lowestScore;
};

export const saveScoreToLeaderboard = ({ name, score, wordsCount }) => {
  const current = getLeaderboard();
  const updated = [
    ...current,
    {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
      name,
      score,
      wordsCount,
      date: new Date().toLocaleDateString("es-AR"),
    },
  ]
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_ENTRIES);

  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
  return updated;
};