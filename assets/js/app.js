(function () {
  const ROUND = 10;
  let quotes = [];
  let mode = "easy";
  let queue = [];
  let index = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let locked = false;

  const startScreen = document.getElementById("start-screen");
  const playScreen = document.getElementById("play-screen");
  const endScreen = document.getElementById("end-screen");
  const easyBtn = document.getElementById("easy");
  const hardBtn = document.getElementById("hard");
  const startBtn = document.getElementById("start");
  const nextBtn = document.getElementById("next");
  const againBtn = document.getElementById("again");
  const quoteEl = document.getElementById("quote");
  const hintEl = document.getElementById("hint");
  const feedback = document.getElementById("feedback");
  const choicesEl = document.getElementById("choices");
  const progressEl = document.getElementById("progress");
  const scoreEl = document.getElementById("score");
  const streakEl = document.getElementById("streak");
  const card = document.getElementById("card");

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function uniqueBy(arr, keyFn) {
    const seen = new Set();
    const out = [];
    arr.forEach((item) => {
      const k = keyFn(item);
      if (!seen.has(k)) { seen.add(k); out.push(item); }
    });
    return out;
  }

  function optionsFor(q) {
    const count = mode === "easy" ? 3 : 4;
    const sameMovie = quotes.filter((x) => x.movie === q.movie && x.character !== q.character);
    const others = quotes.filter((x) => x.character !== q.character);
    const pool = uniqueBy(sameMovie.concat(shuffle(others)), (x) => x.character);
    const picks = pool.slice(0, count - 1).map((x) => x.character);
    return shuffle([q.character].concat(picks));
  }

  function setMode(m) {
    mode = m;
    easyBtn.setAttribute("aria-pressed", m === "easy" ? "true" : "false");
    hardBtn.setAttribute("aria-pressed", m === "hard" ? "true" : "false");
  }

  easyBtn.addEventListener("click", () => setMode("easy"));
  hardBtn.addEventListener("click", () => setMode("hard"));

  function showScreen(which) {
    startScreen.classList.toggle("hidden", which !== "start");
    playScreen.classList.toggle("hidden", which !== "play");
    endScreen.classList.toggle("hidden", which !== "end");
  }

  function updateScore() {
    progressEl.textContent = "Question " + (index + 1) + " of " + ROUND;
    scoreEl.textContent = "Score " + score;
    streakEl.textContent = "Streak " + streak;
  }

  function renderQuestion() {
    locked = false;
    nextBtn.classList.add("hidden");
    const q = queue[index];
    quoteEl.textContent = "“" + q.text + "”";
    hintEl.textContent = mode === "easy" ? q.movie + " (" + q.year + ")" : "Who said it?";
    feedback.textContent = "";
    choicesEl.innerHTML = "";
    optionsFor(q).forEach((name) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice";
      b.textContent = name;
      b.dataset.answer = name;
      choicesEl.appendChild(b);
    });
    card.classList.remove("pop");
    void card.offsetWidth;
    card.classList.add("pop");
    updateScore();
  }

  function celebrate() {
    const total = score;
    const title = total >= 9 ? "Amazing!" : total >= 6 ? "Great job!" : "Nice try!";
    document.getElementById("end-title").textContent = title;
    document.getElementById("end-line").textContent =
      "You got " + total + " out of " + ROUND + " right. Longest streak: " + bestStreak + ".";
    showScreen("end");
  }

  function startGame() {
    score = 0;
    streak = 0;
    bestStreak = 0;
    index = 0;
    queue = shuffle(quotes).slice(0, Math.min(ROUND, quotes.length));
    showScreen("play");
    renderQuestion();
  }

  choicesEl.addEventListener("click", (e) => {
    const b = e.target.closest(".choice");
    if (!b || locked) return;
    locked = true;
    const q = queue[index];
    const pick = b.dataset.answer;
    const right = pick === q.character;
    Array.from(choicesEl.querySelectorAll(".choice")).forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.answer === q.character) btn.classList.add("correct");
      else if (btn === b) btn.classList.add("wrong");
      else btn.classList.add("dim");
    });
    if (right) {
      score += 1;
      streak += 1;
      if (streak > bestStreak) bestStreak = streak;
      feedback.textContent = streak >= 3 ? "Yes! That's a streak of " + streak + "!" : "Yes! That's right!";
    } else {
      streak = 0;
      feedback.textContent = "Nice try! It was " + q.character + ", in " + q.movie + ".";
    }
    updateScore();
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = index + 1 >= queue.length ? "See results" : "Next";
  });

  nextBtn.addEventListener("click", () => {
    if (index + 1 >= queue.length) celebrate();
    else {
      index += 1;
      renderQuestion();
    }
  });

  startBtn.addEventListener("click", startGame);
  againBtn.addEventListener("click", () => {
    showScreen("start");
  });

  fetch("data/quotes.json")
    .then((r) => {
      if (!r.ok) throw new Error("quotes " + r.status);
      return r.json();
    })
    .then((data) => {
      quotes = data.quotes || [];
    })
    .catch(() => {
      quoteEl && (document.querySelector("#start-screen blockquote").textContent =
        "The quote list could not be loaded. Try opening this page with a small local server, or refresh.");
      startBtn.disabled = true;
    });
})();
