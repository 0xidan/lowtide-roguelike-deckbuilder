// Run history and best floor, kept on the title screen between visits.
const KEY = 'lowtide-history-v1';

export function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || { runs: 0, wins: 0, bestFloor: 0, last: '' };
  } catch {
    return { runs: 0, wins: 0, bestFloor: 0, last: '' };
  }
}

export function recordRun(won, floorReached, cause) {
  const history = loadHistory();
  history.runs += 1;
  if (won) history.wins += 1;
  history.bestFloor = Math.max(history.bestFloor, floorReached);
  history.last = cause;
  try { localStorage.setItem(KEY, JSON.stringify(history)); } catch { /* private mode */ }
  return history;
}
