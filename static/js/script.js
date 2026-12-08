const RECENT_LIMIT = 5;

const els = {
  rangeMin: document.getElementById("range-min"),
  rangeMax: document.getElementById("range-max"),
  hintRange: document.getElementById("hint-range"),
  guessInput: document.getElementById("guess-input"),
  guessForm: document.getElementById("guess-form"),
  submitBtn: document.getElementById("submit-btn"),
  feedback: document.getElementById("feedback"),
  newGameBtn: document.getElementById("new-game-btn"),
  statAttempts: document.getElementById("stat-attempts"),
  statWins: document.getElementById("stat-wins"),
  statBest: document.getElementById("stat-best"),
  historyList: document.getElementById("history-list"),
  viewAllBtn: document.getElementById("view-all-btn"),
  historyModal: document.getElementById("history-modal"),
  modalClose: document.getElementById("modal-close"),
  modalHistoryList: document.getElementById("modal-history-list"),
};

let gameOver = false;
let minNumber = 1;
let maxNumber = 100;

function setFeedback(message, type = "info") {
  els.feedback.textContent = message;
  els.feedback.className = "feedback";
  if (type !== "info") {
    els.feedback.classList.add(`feedback--${type}`);
  } else if (message !== "Your feedback will appear here.") {
    els.feedback.classList.add("feedback--info");
  }
}

function formatRange(min, max) {
  return `${min}–${max}`;
}

function bestScoreFromHistory(history) {
  if (!history.length) {
    return "—";
  }
  return Math.min(...history.map((g) => g.attempts));
}

function historyItemHtml(game) {
  const when = game.played_at || "";
  return `
    <li class="history-item">
      <span class="history-item__meta">#${game.secret_number} · ${when}</span>
      <span class="history-item__score">${game.attempts} attempts</span>
    </li>
  `;
}

function renderRecentHistory(history) {
  const recent = history.slice(0, RECENT_LIMIT);
  els.historyList.innerHTML = "";

  if (!recent.length) {
    const li = document.createElement("li");
    li.className = "history-empty";
    li.textContent = "No games played yet";
    els.historyList.appendChild(li);
    return;
  }

  recent.forEach((game) => {
    els.historyList.insertAdjacentHTML("beforeend", historyItemHtml(game));
  });
}

function renderModalHistory(history) {
  els.modalHistoryList.innerHTML = "";
  if (!history.length) {
    els.modalHistoryList.innerHTML =
      '<li class="history-empty">No games played yet</li>';
    return;
  }
  history.forEach((game) => {
    els.modalHistoryList.insertAdjacentHTML("beforeend", historyItemHtml(game));
  });
}

function updateStatsFromGame(data) {
  els.statAttempts.textContent = String(data.attempts ?? 0);
}

function updateStatsFromHistory(history) {
  els.statWins.textContent = String(history.length);
  els.statBest.textContent = String(bestScoreFromHistory(history));
}

function setPlayState(over) {
  gameOver = over;
  els.guessInput.disabled = over;
  els.submitBtn.disabled = over;
  els.newGameBtn.classList.toggle("hidden", !over);
}

async function fetchJson(url, options) {
  const res = await fetch(url, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw { status: res.status, data };
  }
  return data;
}

async function loadGame() {
  const data = await fetchJson("/api/game");
  minNumber = data.min_number;
  maxNumber = data.max_number;
  els.rangeMin.textContent = minNumber;
  els.rangeMax.textContent = maxNumber;
  els.hintRange.textContent = formatRange(minNumber, maxNumber);
  els.guessInput.min = minNumber;
  els.guessInput.max = maxNumber;
  updateStatsFromGame(data);
  setPlayState(data.game_over);
  if (data.game_over) {
    setFeedback("Game finished. Start a new round to keep playing.", "win");
  }
}

async function loadHistory() {
  const data = await fetchJson("/api/history");
  const history = data.history || [];
  updateStatsFromHistory(history);
  renderRecentHistory(history);
  renderModalHistory(history);
  return history;
}

async function startNewGame() {
  await fetchJson("/api/reset", { method: "POST" });
  els.guessInput.value = "";
  setFeedback("Your feedback will appear here.");
  setPlayState(false);
  await loadGame();
  els.guessInput.focus();
}

els.guessForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (gameOver) {
    return;
  }

  const raw = els.guessInput.value.trim();
  if (raw === "") {
    setFeedback("Please enter a number.", "error");
    return;
  }

  const guess = Number(raw);
  if (!Number.isInteger(guess)) {
    setFeedback("Please provide a valid whole number.", "error");
    return;
  }

  try {
    const result = await fetchJson("/api/guess", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guess }),
    });

    els.statAttempts.textContent = String(result.attempts);

    if (result.correct) {
      setFeedback(
        `${result.message} The number was ${result.secret_number}. You won in ${result.attempts} attempts!`,
        "win"
      );
      setPlayState(true);
      await loadHistory();
    } else if (result.message.toLowerCase().includes("low")) {
      setFeedback(result.message, "low");
    } else if (result.message.toLowerCase().includes("high")) {
      setFeedback(result.message, "high");
    } else {
      setFeedback(result.message, "info");
    }
  } catch (err) {
    const msg =
      err.data?.message || "Something went wrong. Please try again.";
    setFeedback(msg, "error");
  }
});

els.newGameBtn.addEventListener("click", () => {
  startNewGame();
});

els.viewAllBtn.addEventListener("click", async () => {
  await loadHistory();
  els.historyModal.showModal();
});

els.modalClose.addEventListener("click", () => {
  els.historyModal.close();
});

els.historyModal.addEventListener("click", (e) => {
  if (e.target === els.historyModal) {
    els.historyModal.close();
  }
});

async function init() {
  try {
    await loadGame();
    await loadHistory();
  } catch {
    setFeedback("Could not reach the game server. Is the app running?", "error");
  }
}

init();