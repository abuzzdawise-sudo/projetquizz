const quiz = [
  {
    question: "Capitale du Sénégal ?",
    answers: ["Dakar", "Thiès", "Kaolack", "Saint-Louis"],
    correct: 0
  },
  {
    question: "5 x 5 = ?",
    answers: ["10", "20", "25", "30"],
    correct: 2
  }
];

// STATE
let current = 0;
let score = 0;
let time = 10;

let stats = {
  correct: 0,
  wrong: 0,
  totalTime: 0,
  streak: 0,
  maxStreak: 0
};

let timer;

// ELEMENTS
const qEl = document.getElementById("question");
const aEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const progress = document.getElementById("progress");

// LOAD QUESTION
function load() {
  const q = quiz[current];

  qEl.textContent = q.question;
  aEl.innerHTML = "";

  q.answers.forEach((ans, i) => {
    const btn = document.createElement("button");
    btn.textContent = ans;

    btn.onclick = () => handleAnswer(i === q.correct, btn);

    aEl.appendChild(btn);
  });

  startTimer();
}

// TIMER
function startTimer() {
  time = 10;

  clearInterval(timer);

  timer = setInterval(() => {
    time--;
    timeEl.textContent = time;

    const offset = 314 - (314 * time / 10);
    progress.style.strokeDashoffset = offset;

    if (time <= 3) document.querySelector(".timer").style.transform = "scale(1.1)";
    else document.querySelector(".timer").style.transform = "scale(1)";

    if (time <= 0) {
      clearInterval(timer);
      next();
    }

  }, 1000);
}

// SCORE SYSTEM
function handleAnswer(correct, btn) {

  clearInterval(timer);

  const timeSpent = 10 - time;

  stats.totalTime += timeSpent;

  if (correct) {
    stats.correct++;
    stats.streak++;

    const points = 100 + time * 10;
    score += points;

    showPoints(points);

    btn.classList.add("correct");

  } else {
    stats.wrong++;
    stats.streak = 0;

    btn.classList.add("wrong");
  }

  stats.maxStreak = Math.max(stats.maxStreak, stats.streak);

  scoreEl.textContent = score;

  setTimeout(next, 800);
}

// NEXT
function next() {
  current++;

  if (current < quiz.length) {
    load();
  } else {
    showStats();
  }
}

// POINTS ANIMATION
function showPoints(points) {
  const el = document.createElement("div");
  el.className = "points";
  el.textContent = `+${points}`;

  document.body.appendChild(el);

  setTimeout(() => el.remove(), 1000);
}

// STATS SCREEN
function showStats() {

  const total = stats.correct + stats.wrong;
  const accuracy = total ? (stats.correct / total) * 100 : 0;
  const avgTime = total ? stats.totalTime / total : 0;

  document.body.innerHTML = `
    <div style="text-align:center;padding:50px;color:white;">
      <h1>🏆 Résultats</h1>

      <p>Score: ${score}</p>
      <p>Accuracy: ${accuracy.toFixed(1)}%</p>
      <p>Temps moyen: ${avgTime.toFixed(2)}s</p>
      <p>Max streak: ${stats.maxStreak}</p>
    </div>
  `;
}

// INIT
load();