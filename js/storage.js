const STORAGE_KEY = "warmup_5aside_v1";
const USER_ID_KEY = "warmup_user_id";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return JSON.parse(raw);
  } catch {
    return defaultState();
  }
}

function defaultState() {
  return { openedPacks: [], results: [] };
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function isDailyPackOpened() {
  return loadState().openedPacks.includes(localDateStr());
}

function markDailyPackOpened() {
  const today = localDateStr();
  const state = loadState();
  if (!state.openedPacks.includes(today)) {
    state.openedPacks.push(today);
    saveState(state);
  }
}

function saveDailyResult(stage, won) {
  const today = localDateStr();
  const state = loadState();
  const entry = { date: today, stage, won };
  const idx = state.results.findIndex(r => r.date === today);
  if (idx >= 0) state.results[idx] = entry;
  else state.results.push(entry);
  saveState(state);
}

function getTodayResult() {
  return loadState().results.find(r => r.date === localDateStr()) || null;
}

function resetAll() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(USER_ID_KEY);
}
