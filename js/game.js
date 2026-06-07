// ── Constants ──────────────────────────────────────────────────────────
const STAGES      = ["Round of 32", "Round of 16", "Quarterfinal", "Semifinal", "Final"];
const STAGE_SHORT = { "Round of 32": "R32", "Round of 16": "R16", "Quarterfinal": "QF", "Semifinal": "SF", "Final": "F" };
const STAT_LABELS = { pac: "PAC", sht: "SHT", pas: "PAS", drb: "DRB", def: "DEF" };

// ── Game state ─────────────────────────────────────────────────────────
let gs = {
  phase: "pack",
  packCards: [],
  team: [],
  opponents: [],
  round: 0,
  rounds: [],
};

// ── Init ───────────────────────────────────────────────────────────────
function init() {
  if (isDailyPackOpened()) {
    showAlreadyOpened();
  } else {
    showPackSeal();
  }
}

// ── Pack Seal ──────────────────────────────────────────────────────────
function showPackSeal() {
  const area = document.getElementById("game-area");
  area.innerHTML = `
    <div class="pack-seal">
      <div class="pack-envelope" id="pack-envelope">
        <div class="pack-shine"></div>
        <div class="pack-label">
          <span class="pack-week-badge">Daily Pack</span>
          <h2 class="pack-title">World Cup 2026</h2>
          <p class="pack-subtitle">8 players · Pick your 5 · Go all the way</p>
        </div>
        <div class="pack-cards-preview">
          ${[1,2,3,4].map(i => `<div class="preview-card" style="--i:${i}"></div>`).join("")}
        </div>
      </div>
      <button class="btn-open-pack" id="btn-open-pack" onclick="triggerOpenPack()">
        Open Pack
      </button>
    </div>
  `;
}

function triggerOpenPack() {
  markDailyPackOpened();
  const btn = document.getElementById("btn-open-pack");
  const env = document.getElementById("pack-envelope");
  if (btn) { btn.disabled = true; btn.textContent = "Opening…"; }
  if (env) env.classList.add("is-tearing");
  setTimeout(showDraftScreen, 520);
}

// ── Draft Screen ───────────────────────────────────────────────────────
function showDraftScreen() {
  gs.packCards = getDailyPackCards();
  gs.team = [];

  const area = document.getElementById("game-area");
  area.innerHTML = `
    <div class="draft-screen fade-in">
      <div class="draft-header">
        <h2 class="draft-title">Build your squad</h2>
        <p class="draft-sub">Pick <strong>5 players</strong> — the order you select is the order they play.</p>
        <div class="draft-counter" id="draft-counter">0 / 5 selected</div>
      </div>
      <div class="draft-grid" id="draft-grid">
        ${gs.packCards.map(p => playerCardHTML(p, true)).join("")}
      </div>
      <button class="btn-kickoff" id="btn-kickoff" disabled onclick="kickOff()">
        Kick Off →
      </button>
    </div>
  `;
}

function toggleSelect(playerId) {
  const idx = gs.team.findIndex(x => x.id === playerId);
  if (idx >= 0) {
    gs.team.splice(idx, 1);
  } else {
    if (gs.team.length >= 5) return;
    gs.team.push(getPlayerById(playerId));
  }
  updateDraftUI();
}

function updateDraftUI() {
  gs.packCards.forEach(player => {
    const card = document.querySelector(`[data-player-id="${player.id}"]`);
    if (!card) return;
    const selIdx = gs.team.findIndex(x => x.id === player.id);
    const isSelected = selIdx >= 0;
    const isDimmed = !isSelected && gs.team.length >= 5;
    card.classList.toggle("selected", isSelected);
    card.classList.toggle("dimmed", isDimmed);
    const badge = card.querySelector(".sel-badge");
    if (badge) badge.textContent = isSelected ? selIdx + 1 : "";
  });

  const counter = document.getElementById("draft-counter");
  if (counter) counter.textContent = `${gs.team.length} / 5 selected`;

  const btn = document.getElementById("btn-kickoff");
  if (btn) btn.disabled = gs.team.length < 5;
}

// ── Kick Off ───────────────────────────────────────────────────────────
function kickOff() {
  gs.opponents = getOpponentCards(gs.packCards.map(p => p.id));
  gs.round = 0;
  gs.rounds = [];
  gs.phase = "battle";
  startRound(0);
}

// ── Battle Round ───────────────────────────────────────────────────────
function startRound(roundIndex) {
  const yourCard = gs.team[roundIndex];
  const oppCard  = gs.opponents[roundIndex];
  const stage    = STAGES[roundIndex];

  const area = document.getElementById("game-area");
  area.innerHTML = `
    <div class="battle-screen fade-in">

      <div class="stage-header">
        <div class="stage-progress">
          ${STAGES.map((s, i) => `
            <div class="step-wrap">
              <div class="step-dot ${i < roundIndex ? "done" : i === roundIndex ? "active" : ""}"></div>
              <div class="step-lbl">${STAGE_SHORT[s]}</div>
            </div>
            ${i < STAGES.length - 1 ? `<div class="step-line ${i < roundIndex ? "done" : ""}"></div>` : ""}
          `).join("")}
        </div>
        <h2 class="stage-name">${stage}</h2>
      </div>

      <div class="battle-arena" id="battle-arena">
        <div class="arena-side your-side">
          <div class="arena-label">You</div>
          ${playerCardHTML(yourCard, false)}
        </div>
        <div class="vs-block">VS</div>
        <div class="arena-side opp-side">
          <div class="arena-label">Opponent</div>
          ${playerCardHTML(oppCard, false)}
        </div>
      </div>

      <div class="stat-picker" id="stat-picker">
        <p class="stat-picker-label">Choose your stat to challenge</p>
        <div class="stat-btns" id="stat-btns">
          ${["pac","sht","pas","drb","def"].map(s => `
            <button
              class="stat-btn"
              data-stat="${s}"
              onclick="pickStat('${s}','${yourCard.id}','${oppCard.id}')"
            >
              <span class="stat-btn-key">${STAT_LABELS[s]}</span>
              <span class="stat-btn-val">${yourCard.stats[s]}</span>
            </button>
          `).join("")}
        </div>
      </div>

    </div>
  `;
}

function pickStat(stat, yourId, oppId) {
  document.querySelectorAll(".stat-btn").forEach(b => b.disabled = true);

  const yourCard = getPlayerById(yourId);
  const oppCard  = getPlayerById(oppId);

  const variance = () => Math.floor(Math.random() * 11) - 5;
  const yourVal  = Math.max(1, Math.min(99, yourCard.stats[stat] + variance()));
  const oppVal   = Math.max(1, Math.min(99, oppCard.stats[stat] + variance()));
  const won      = yourVal > oppVal;

  // Highlight picked stat on both cards
  document.querySelectorAll(`[data-stat-row="${stat}"]`).forEach(row => {
    row.classList.add("stat-row-picked");
  });

  // Animate button to show comparison
  const pickedBtn = document.querySelector(`.stat-btn[data-stat="${stat}"]`);
  if (pickedBtn) {
    pickedBtn.classList.add("picked");
    pickedBtn.innerHTML = `
      <span class="stat-btn-key">${STAT_LABELS[stat]}</span>
      <span class="stat-compare">
        <span class="cmp-you">${yourVal}</span>
        <span class="cmp-sep">vs</span>
        <span class="cmp-opp ${won ? "cmp-losing" : "cmp-winning"}">${oppVal}</span>
      </span>
    `;
  }

  setTimeout(() => {
    const arena = document.getElementById("battle-arena");
    if (arena) {
      arena.style.position = "relative";
      const flash = document.createElement("div");
      flash.className = `round-flash ${won ? "flash-win" : "flash-lose"}`;
      flash.innerHTML = `
        <span class="flash-word">${won ? "WIN" : "OUT"}</span>
        <span class="flash-detail">${STAT_LABELS[stat]}: ${yourVal} vs ${oppVal}</span>
      `;
      arena.appendChild(flash);
    }

    gs.rounds.push({ yourCard, oppCard, stat, yourVal, oppVal, won });

    setTimeout(() => {
      if (won) {
        if (gs.round >= 4) {
          showChampion();
        } else {
          gs.round++;
          startRound(gs.round);
        }
      } else {
        showEliminated();
      }
    }, 1500);
  }, 600);
}

// ── Result: Eliminated ─────────────────────────────────────────────────
function showEliminated() {
  const stage = STAGES[gs.round];
  saveDailyResult(stage, false);

  const area = document.getElementById("game-area");
  area.innerHTML = `
    <div class="result-screen eliminated-screen fade-in">
      <div class="result-icon elim-icon">✗</div>
      <h2 class="result-headline elim-headline">Eliminated</h2>
      <p class="result-stage-line">You went out in the <strong>${stage}</strong></p>
      ${recapHTML()}
      <button class="btn-share" onclick="shareResult()">Share my result</button>
      <p class="comeback-label">New pack tomorrow</p>
    </div>
  `;
}

// ── Result: World Champion ─────────────────────────────────────────────
function showChampion() {
  saveDailyResult("Final", true);
  const names = gs.team.map(p => p.name.split(" ").slice(-1)[0]).join(", ");

  const area = document.getElementById("game-area");
  area.innerHTML = `
    <div class="result-screen champion-screen fade-in">
      <div class="trophy-anim">🏆</div>
      <h2 class="result-headline champ-headline">World Champion!</h2>
      <p class="result-stage-line">You went all the way with <strong>${names}</strong></p>
      ${recapHTML()}
      <button class="btn-share" onclick="shareResult()">Share my result</button>
      <p class="comeback-label">New pack tomorrow</p>
    </div>
  `;
}

// ── Already Opened ─────────────────────────────────────────────────────
function showAlreadyOpened() {
  const result = getTodayResult();
  const area = document.getElementById("game-area");
  area.innerHTML = `
    <div class="already-opened fade-in">
      <div class="ao-icon">${result && result.won ? "🏆" : "⚽"}</div>
      <p class="ao-label">Today's pack has been opened</p>
      ${result
        ? `<p class="ao-result">${result.won
            ? "You were crowned World Champion!"
            : `You went out in the <strong>${result.stage}</strong>`
          }</p>`
        : ""}
      <p class="comeback-label">Come back tomorrow for a new pack</p>
    </div>
  `;
}

// ── Recap ──────────────────────────────────────────────────────────────
function recapHTML() {
  if (!gs.rounds.length) return "";
  const rows = gs.rounds.map((r, i) => `
    <div class="recap-row ${r.won ? "recap-win" : "recap-lose"}">
      <span class="recap-stage">${STAGE_SHORT[STAGES[i]]}</span>
      <span class="recap-player">${r.yourCard.flag} ${r.yourCard.name.split(" ").slice(-1)[0]}</span>
      <span class="recap-stat">${STAT_LABELS[r.stat]}</span>
      <span class="recap-vals">${r.yourVal} – ${r.oppVal}</span>
      <span class="recap-icon">${r.won ? "✓" : "✗"}</span>
    </div>
  `).join("");
  return `<div class="round-recap">${rows}</div>`;
}

// ── Share ──────────────────────────────────────────────────────────────
function shareResult() {
  const result = getTodayResult();
  if (!result) return;

  const stageEmojis = gs.rounds.map(r => r.won ? "🟢" : "🔴").join("");
  const text = result.won
    ? `🏆 I won the World Cup in today's Warmup FC 5-a-side!\n${stageEmojis}\nhttps://warmupfc.beehiiv.com`
    : `⚽ Eliminated in the ${result.stage} — Warmup FC 5-a-side\n${stageEmojis}\nhttps://warmupfc.beehiiv.com`;

  if (navigator.share) {
    navigator.share({ text });
  } else {
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.querySelector(".btn-share");
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => btn.textContent = orig, 2000);
      }
    });
  }
}

// ── Card HTML ──────────────────────────────────────────────────────────
function playerCardHTML(player, isDraft) {
  const statsHTML = ["pac","sht","pas","drb","def"].map(s => {
    const val = player.stats[s];
    return `
      <div class="stat-row" data-stat-row="${s}">
        <span class="stat-lbl">${STAT_LABELS[s]}</span>
        <div class="stat-track"><div class="stat-fill" style="width:${val}%"></div></div>
        <span class="stat-num">${val}</span>
      </div>
    `;
  }).join("");

  const draftAttrs = isDraft
    ? `data-player-id="${player.id}" onclick="toggleSelect('${player.id}')" tabindex="0"`
    : "";

  return `
    <div class="player-card rarity-${player.rarity} ${isDraft ? "draft-card" : ""}"
         ${draftAttrs}
         style="--c1:${player.teamColors[0]};--c2:${player.teamColors[1]}">
      <div class="card-left">
        <span class="card-flag">${player.flag}</span>
        <span class="card-pos">${player.position}</span>
        <span class="card-ovr">${player.overall}</span>
        ${isDraft ? '<span class="sel-badge"></span>' : ""}
      </div>
      <div class="card-right">
        <p class="card-name">${player.name}</p>
        <div class="card-stats">${statsHTML}</div>
      </div>
    </div>
  `;
}

window.addEventListener("DOMContentLoaded", init);
