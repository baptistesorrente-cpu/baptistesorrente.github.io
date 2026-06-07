// stats: pac=pace, sht=shooting, pas=passing, drb=dribbling, def=defending
// rarity: gold | silver | bronze

const PLAYERS = [

  // ── GOALKEEPERS ───────────────────────────────────────────────────────
  {
    id: "alisson",
    name: "Alisson Becker",
    country: "Brazil", flag: "🇧🇷",
    position: "GK", overall: 88, rarity: "gold",
    teamColors: ["#009C3B", "#FFDF00"],
    stats: { pac: 58, sht: 24, pas: 72, drb: 30, def: 88 },
  },
  {
    id: "courtois",
    name: "Thibaut Courtois",
    country: "Belgium", flag: "🇧🇪",
    position: "GK", overall: 89, rarity: "gold",
    teamColors: ["#000000", "#FAE042"],
    stats: { pac: 54, sht: 26, pas: 68, drb: 28, def: 90 },
  },
  {
    id: "maignan",
    name: "Mike Maignan",
    country: "France", flag: "🇫🇷",
    position: "GK", overall: 85, rarity: "silver",
    teamColors: ["#002395", "#ED2939"],
    stats: { pac: 62, sht: 20, pas: 66, drb: 25, def: 84 },
  },
  {
    id: "dibu",
    name: "Emiliano Martínez",
    country: "Argentina", flag: "🇦🇷",
    position: "GK", overall: 87, rarity: "gold",
    teamColors: ["#74ACDF", "#FFFFFF"],
    stats: { pac: 52, sht: 18, pas: 62, drb: 22, def: 86 },
  },
  {
    id: "unai",
    name: "Unai Simón",
    country: "Spain", flag: "🇪🇸",
    position: "GK", overall: 82, rarity: "silver",
    teamColors: ["#AA151B", "#F1BF00"],
    stats: { pac: 56, sht: 16, pas: 70, drb: 24, def: 82 },
  },

  // ── DEFENDERS ─────────────────────────────────────────────────────────
  {
    id: "vandijk",
    name: "Virgil van Dijk",
    country: "Netherlands", flag: "🇳🇱",
    position: "DEF", overall: 90, rarity: "gold",
    teamColors: ["#FF6200", "#FFFFFF"],
    stats: { pac: 78, sht: 54, pas: 72, drb: 60, def: 91 },
  },
  {
    id: "rdias",
    name: "Rúben Dias",
    country: "Portugal", flag: "🇵🇹",
    position: "DEF", overall: 88, rarity: "gold",
    teamColors: ["#006600", "#FF0000"],
    stats: { pac: 74, sht: 44, pas: 70, drb: 56, def: 90 },
  },
  {
    id: "saliba",
    name: "William Saliba",
    country: "France", flag: "🇫🇷",
    position: "DEF", overall: 85, rarity: "silver",
    teamColors: ["#002395", "#ED2939"],
    stats: { pac: 82, sht: 42, pas: 68, drb: 60, def: 86 },
  },
  {
    id: "grimaldo",
    name: "Alejandro Grimaldo",
    country: "Spain", flag: "🇪🇸",
    position: "DEF", overall: 82, rarity: "silver",
    teamColors: ["#AA151B", "#F1BF00"],
    stats: { pac: 78, sht: 62, pas: 74, drb: 72, def: 78 },
  },
  {
    id: "walker",
    name: "Kyle Walker",
    country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    position: "DEF", overall: 82, rarity: "silver",
    teamColors: ["#CF091B", "#FFFFFF"],
    stats: { pac: 90, sht: 54, pas: 68, drb: 64, def: 80 },
  },
  {
    id: "marquinhos",
    name: "Marquinhos",
    country: "Brazil", flag: "🇧🇷",
    position: "DEF", overall: 84, rarity: "silver",
    teamColors: ["#009C3B", "#FFDF00"],
    stats: { pac: 74, sht: 46, pas: 70, drb: 56, def: 84 },
  },
  {
    id: "lmartinez",
    name: "Lisandro Martínez",
    country: "Argentina", flag: "🇦🇷",
    position: "DEF", overall: 83, rarity: "silver",
    teamColors: ["#74ACDF", "#FFFFFF"],
    stats: { pac: 70, sht: 48, pas: 66, drb: 52, def: 86 },
  },
  {
    id: "thernandez",
    name: "Theo Hernández",
    country: "France", flag: "🇫🇷",
    position: "DEF", overall: 82, rarity: "silver",
    teamColors: ["#002395", "#ED2939"],
    stats: { pac: 86, sht: 58, pas: 68, drb: 70, def: 75 },
  },

  // ── MIDFIELDERS ───────────────────────────────────────────────────────
  {
    id: "bellingham",
    name: "Jude Bellingham",
    country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    position: "MID", overall: 91, rarity: "gold",
    teamColors: ["#CF091B", "#FFFFFF"],
    stats: { pac: 80, sht: 82, pas: 84, drb: 86, def: 68 },
  },
  {
    id: "pedri",
    name: "Pedri",
    country: "Spain", flag: "🇪🇸",
    position: "MID", overall: 88, rarity: "gold",
    teamColors: ["#AA151B", "#F1BF00"],
    stats: { pac: 74, sht: 70, pas: 88, drb: 88, def: 72 },
  },
  {
    id: "rodri",
    name: "Rodri",
    country: "Spain", flag: "🇪🇸",
    position: "MID", overall: 91, rarity: "gold",
    teamColors: ["#AA151B", "#F1BF00"],
    stats: { pac: 68, sht: 68, pas: 89, drb: 76, def: 84 },
  },
  {
    id: "valverde",
    name: "Federico Valverde",
    country: "Uruguay", flag: "🇺🇾",
    position: "MID", overall: 86, rarity: "silver",
    teamColors: ["#5EB6E4", "#FFFFFF"],
    stats: { pac: 80, sht: 78, pas: 79, drb: 76, def: 74 },
  },
  {
    id: "efernandez",
    name: "Enzo Fernández",
    country: "Argentina", flag: "🇦🇷",
    position: "MID", overall: 83, rarity: "silver",
    teamColors: ["#74ACDF", "#FFFFFF"],
    stats: { pac: 70, sht: 72, pas: 82, drb: 74, def: 68 },
  },
  {
    id: "bfernandes",
    name: "Bruno Fernandes",
    country: "Portugal", flag: "🇵🇹",
    position: "MID", overall: 85, rarity: "silver",
    teamColors: ["#006600", "#FF0000"],
    stats: { pac: 72, sht: 78, pas: 84, drb: 80, def: 54 },
  },
  {
    id: "gavi",
    name: "Gavi",
    country: "Spain", flag: "🇪🇸",
    position: "MID", overall: 86, rarity: "silver",
    teamColors: ["#AA151B", "#F1BF00"],
    stats: { pac: 70, sht: 66, pas: 86, drb: 84, def: 72 },
  },
  {
    id: "musiala",
    name: "Jamal Musiala",
    country: "Germany", flag: "🇩🇪",
    position: "MID", overall: 87, rarity: "gold",
    teamColors: ["#000000", "#DD0000"],
    stats: { pac: 80, sht: 78, pas: 82, drb: 88, def: 60 },
  },
  {
    id: "wirtz",
    name: "Florian Wirtz",
    country: "Germany", flag: "🇩🇪",
    position: "MID", overall: 87, rarity: "gold",
    teamColors: ["#000000", "#DD0000"],
    stats: { pac: 76, sht: 80, pas: 85, drb: 86, def: 56 },
  },
  {
    id: "szoboszlai",
    name: "Dominik Szoboszlai",
    country: "Hungary", flag: "🇭🇺",
    position: "MID", overall: 82, rarity: "silver",
    teamColors: ["#CE2939", "#477050"],
    stats: { pac: 78, sht: 78, pas: 78, drb: 78, def: 66 },
  },

  // ── ATTACKERS ─────────────────────────────────────────────────────────
  {
    id: "mbappe",
    name: "Kylian Mbappé",
    country: "France", flag: "🇫🇷",
    position: "ATT", overall: 91, rarity: "gold",
    teamColors: ["#002395", "#ED2939"],
    stats: { pac: 97, sht: 89, pas: 80, drb: 92, def: 36 },
  },
  {
    id: "vinicius",
    name: "Vinicius Jr",
    country: "Brazil", flag: "🇧🇷",
    position: "ATT", overall: 90, rarity: "gold",
    teamColors: ["#009C3B", "#FFDF00"],
    stats: { pac: 95, sht: 84, pas: 78, drb: 94, def: 30 },
  },
  {
    id: "haaland",
    name: "Erling Haaland",
    country: "Norway", flag: "🇳🇴",
    position: "ATT", overall: 91, rarity: "gold",
    teamColors: ["#EF2B2D", "#FFFFFF"],
    stats: { pac: 88, sht: 94, pas: 65, drb: 80, def: 42 },
  },
  {
    id: "kane",
    name: "Harry Kane",
    country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    position: "ATT", overall: 90, rarity: "gold",
    teamColors: ["#CF091B", "#FFFFFF"],
    stats: { pac: 72, sht: 91, pas: 82, drb: 78, def: 44 },
  },
  {
    id: "yamal",
    name: "Lamine Yamal",
    country: "Spain", flag: "🇪🇸",
    position: "ATT", overall: 89, rarity: "gold",
    teamColors: ["#AA151B", "#F1BF00"],
    stats: { pac: 86, sht: 80, pas: 82, drb: 90, def: 32 },
  },
  {
    id: "jalvarez",
    name: "Julián Álvarez",
    country: "Argentina", flag: "🇦🇷",
    position: "ATT", overall: 85, rarity: "silver",
    teamColors: ["#74ACDF", "#FFFFFF"],
    stats: { pac: 80, sht: 82, pas: 72, drb: 80, def: 42 },
  },
  {
    id: "dnunez",
    name: "Darwin Núñez",
    country: "Uruguay", flag: "🇺🇾",
    position: "ATT", overall: 83, rarity: "silver",
    teamColors: ["#5EB6E4", "#FFFFFF"],
    stats: { pac: 90, sht: 82, pas: 60, drb: 78, def: 34 },
  },
  {
    id: "foden",
    name: "Phil Foden",
    country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    position: "ATT", overall: 86, rarity: "silver",
    teamColors: ["#CF091B", "#FFFFFF"],
    stats: { pac: 80, sht: 80, pas: 82, drb: 88, def: 40 },
  },
  {
    id: "gramos",
    name: "Gonçalo Ramos",
    country: "Portugal", flag: "🇵🇹",
    position: "ATT", overall: 82, rarity: "silver",
    teamColors: ["#006600", "#FF0000"],
    stats: { pac: 74, sht: 84, pas: 66, drb: 72, def: 38 },
  },
  {
    id: "saka",
    name: "Bukayo Saka",
    country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    position: "ATT", overall: 85, rarity: "silver",
    teamColors: ["#CF091B", "#FFFFFF"],
    stats: { pac: 82, sht: 80, pas: 80, drb: 84, def: 44 },
  },
  {
    id: "raphinha",
    name: "Raphinha",
    country: "Brazil", flag: "🇧🇷",
    position: "ATT", overall: 84, rarity: "silver",
    teamColors: ["#009C3B", "#FFDF00"],
    stats: { pac: 86, sht: 82, pas: 72, drb: 84, def: 36 },
  },
  {
    id: "dembele",
    name: "Ousmane Dembélé",
    country: "France", flag: "🇫🇷",
    position: "ATT", overall: 83, rarity: "silver",
    teamColors: ["#002395", "#ED2939"],
    stats: { pac: 90, sht: 76, pas: 70, drb: 88, def: 30 },
  },
];

// ── Helpers ────────────────────────────────────────────────────────────

function getPlayerById(id) {
  return PLAYERS.find(p => p.id === id);
}

function localDateStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getUserId() {
  let id = localStorage.getItem("warmup_user_id");
  if (!id) {
    id = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
    localStorage.setItem("warmup_user_id", id);
  }
  return id;
}

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  }
  return h;
}

function seededShuffle(arr, seed) {
  const result = [...arr];
  let s = seed >>> 0;
  for (let i = result.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Returns 8 cards: 1 GK, 2 DEF, 2 MID, 3 ATT — seeded by user+date
function getDailyPackCards() {
  const seed = hashStr(getUserId() + localDateStr());
  const byPos = pos => PLAYERS.filter(p => p.position === pos);
  const gks  = seededShuffle(byPos("GK"),  seed ^ 1).slice(0, 1);
  const defs = seededShuffle(byPos("DEF"), seed ^ 2).slice(0, 2);
  const mids = seededShuffle(byPos("MID"), seed ^ 3).slice(0, 2);
  const atts = seededShuffle(byPos("ATT"), seed ^ 4).slice(0, 3);
  return seededShuffle([...gks, ...defs, ...mids, ...atts], seed);
}

// Returns 5 opponent cards that don't overlap with the given pack ids
function getOpponentCards(packIds) {
  const seed = hashStr(getUserId() + localDateStr() + "opp");
  const pool = PLAYERS.filter(p => !packIds.includes(p.id));
  return seededShuffle(pool, seed).slice(0, 5);
}
