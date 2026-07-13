/* ===================================================================
   RING SCHEDULE — data + logic
   Three weekly training templates (beginner / intermediate / advanced)
   with localStorage-backed "rounds completed" tracking per level.
=================================================================== */

const SCHEDULE = {
  beginner: {
    label: "Beginner",
    corner: "blue",
    tag: "Weeks 1–6",
    intro: "Build the stance, the jab, and the habit of showing up. Volume is low on purpose — clean technique now saves you from bad habits you'd otherwise have to unlearn later.",
    days: [
      { day: "Monday", type: "Technique", duration: "40 min", focus: "Stance, Footwork & Jab",
        items: ["10 min skip rope / shadow warm-up", "Basic stance + guard drilling, 4 x 3 min", "Jab-only shadowboxing, 3 x 2 min", "Footwork ladder or line drills, 10 min"] },
      { day: "Tuesday", type: "Conditioning", duration: "30 min", focus: "Light Cardio",
        items: ["20–25 min easy jog or bike, conversational pace", "Core circuit: plank, dead bug, bicycle crunch — 3 rounds"] },
      { day: "Wednesday", type: "Technique", duration: "40 min", focus: "Jab-Cross & Defense Basics",
        items: ["10 min warm-up", "Jab-cross combo on shadow, 4 x 2 min", "Slip and roll basics against a coach or mirror, 10 min", "Light bag work — straight punches only, 3 x 2 min"] },
      { day: "Thursday", type: "Rest", duration: "—", focus: "Recovery",
        items: ["Light stretching or a walk", "Mobility work for shoulders and hips, 10–15 min"] },
      { day: "Friday", type: "Technique", duration: "45 min", focus: "Combos & Bag Intro",
        items: ["10 min warm-up", "Jab-cross-hook combo drilling, 4 x 2 min", "Bag work: 4 x 2 min rounds, focus on form over power", "Cool-down stretch, 5 min"] },
      { day: "Saturday", type: "Conditioning", duration: "35 min", focus: "Full-Body Basics",
        items: ["Bodyweight circuit: squats, push-ups, rows, lunges — 3 rounds", "15 min easy cardio to finish"] },
      { day: "Sunday", type: "Rest", duration: "—", focus: "Full Recovery",
        items: ["No training — sleep, food, and hydration are today's work"] },
    ],
  },

  intermediate: {
    label: "Intermediate",
    corner: "gold",
    tag: "Weeks 7–16",
    intro: "Combinations get longer, rounds get harder, and defense starts working together with offense. This is where output and ring IQ start to build on top of the technique you already own.",
    days: [
      { day: "Monday", type: "Technique", duration: "55 min", focus: "Combination Building",
        items: ["10 min warm-up + shadow", "4–6 punch combos on shadow, 5 x 3 min", "Mitt work or bag: combo focus, 5 x 3 min", "Defensive footwork drilling, 10 min"] },
      { day: "Tuesday", type: "Conditioning", duration: "40 min", focus: "Interval Cardio",
        items: ["6 x 3 min rounds: 30s sprint / 30s jog intervals, 1 min rest between", "Core finisher: 3 rounds of weighted twists + leg raises"] },
      { day: "Wednesday", type: "Technique", duration: "55 min", focus: "Defense & Counters",
        items: ["10 min warm-up", "Slip-counter drilling with a partner or coach, 5 x 3 min", "Bag work: defense-to-offense combos, 5 x 3 min", "Head movement on the double-end bag, 10 min"] },
      { day: "Thursday", type: "Strength", duration: "45 min", focus: "Power & Core",
        items: ["Medicine ball rotational throws, 4 sets", "Weighted core circuit, 3 rounds", "Light mobility and stretching, 10 min"] },
      { day: "Friday", type: "Technique", duration: "60 min", focus: "Sparring Prep",
        items: ["10 min warm-up", "Controlled pad work with a coach, 6 x 3 min", "Light technical sparring or drilling, 4 x 3 min", "Cool-down and review, 10 min"] },
      { day: "Saturday", type: "Conditioning", duration: "40 min", focus: "Roadwork",
        items: ["25–30 min steady-state run", "Skip rope finisher, 3 x 3 min"] },
      { day: "Sunday", type: "Rest", duration: "—", focus: "Active Recovery",
        items: ["Optional easy walk or swim", "Foam rolling / mobility, 15 min"] },
    ],
  },

  advanced: {
    label: "Advanced",
    corner: "red",
    tag: "Fight Camp",
    intro: "Full fight-camp density: live rounds, championship-pace conditioning, and recovery that's tracked as closely as the work. This template assumes access to a coach, sparring partners, and proper supervision.",
    days: [
      { day: "Monday", type: "Sparring", duration: "75 min", focus: "Live Rounds",
        items: ["15 min warm-up + mobility", "Supervised sparring, 6–8 x 3 min rounds", "Cool-down shadow + stretch, 15 min"] },
      { day: "Tuesday", type: "Conditioning", duration: "50 min", focus: "High-Intensity Intervals",
        items: ["8 x 3 min rounds: hill sprints or bike sprints, 1 min rest", "Weighted core circuit, 4 rounds"] },
      { day: "Wednesday", type: "Technique", duration: "70 min", focus: "Mitt Work & Combos",
        items: ["15 min warm-up", "Advanced mitt work with coach, 8 x 3 min", "Bag power rounds, 5 x 3 min", "Footwork and angles drilling, 15 min"] },
      { day: "Thursday", type: "Strength", duration: "55 min", focus: "Power & Explosiveness",
        items: ["Olympic lift variations or plyometrics, coach-supervised", "Rotational power work, 4 sets", "Mobility and prehab, 15 min"] },
      { day: "Friday", type: "Sparring", duration: "75 min", focus: "Live Rounds",
        items: ["15 min warm-up", "Supervised sparring, 6–8 x 3 min rounds, game-planning focus", "Cool-down and coach debrief, 15 min"] },
      { day: "Saturday", type: "Conditioning", duration: "45 min", focus: "Roadwork & Rope",
        items: ["30–40 min steady or fartlek run", "Skip rope, 5 x 3 min"] },
      { day: "Sunday", type: "Rest", duration: "—", focus: "Full Recovery",
        items: ["No training — recovery modalities as needed (massage, ice bath, sleep)", "Light game-film review only if it doesn't eat into rest"] },
    ],
  },
};

const RING_COLORS = { blue: "#3d6a97", gold: "#c9a04a", red: "#c4362b" };

const STORAGE_KEY = "ring-schedule-progress-v1";
let progress = loadProgress();
let activeLevel = "beginner";

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    /* storage unavailable — progress just won't persist */
  }
}

function getLevelProgress(level) {
  if (!progress[level]) progress[level] = {};
  return progress[level];
}

function renderLevelIntro(level) {
  const data = SCHEDULE[level];
  const el = document.getElementById("level-intro");
  el.innerHTML = `
    <span class="round-tag">${data.tag}</span>
    <div>
      <h2>${data.label} Program</h2>
      <p>${data.intro}</p>
    </div>
  `;
}

function renderScorecard(level) {
  const data = SCHEDULE[level];
  const lp = getLevelProgress(level);
  const trainingDays = data.days.filter((d) => d.type !== "Rest");
  const doneCount = trainingDays.filter((d, i) => lp[data.days.indexOf(d)]).length;
  const pct = trainingDays.length ? Math.round((doneCount / trainingDays.length) * 100) : 0;

  const el = document.getElementById("scorecard");
  el.innerHTML = `
    <div class="score-ring-wrap">
      <div class="score-ring" style="--pct:${pct}; --ring-color:${RING_COLORS[data.corner]}"></div>
    </div>
    <div class="score-text">
      <p class="score-title">This Week's Card</p>
      <p class="score-detail">${doneCount} of ${trainingDays.length} training rounds complete (${pct}%)</p>
    </div>
    <button class="reset-week" id="reset-week-btn">Reset Week</button>
  `;

  document.getElementById("reset-week-btn").addEventListener("click", () => {
    progress[level] = {};
    saveProgress();
    renderAll(level);
  });
}

function renderFightCard(level) {
  const data = SCHEDULE[level];
  const lp = getLevelProgress(level);
  const el = document.getElementById("fight-card");

  el.innerHTML = data.days
    .map((d, i) => {
      const isRest = d.type === "Rest";
      const isDone = !!lp[i];
      return `
        <article class="round-card ${isDone ? "is-done" : ""}" data-rest="${isRest}">
          <div class="round-meta">
            <p class="round-number">Round ${i + 1}</p>
            <p class="round-day">${d.day}</p>
          </div>
          <div class="round-body">
            <h3>${d.focus} <span class="round-duration">— ${d.duration}</span></h3>
            <p class="round-type">${d.type}</p>
            <ul>${d.items.map((it) => `<li>${it}</li>`).join("")}</ul>
          </div>
          <div class="round-check">
            <button class="stamp-btn ${isDone ? "checked" : ""}" data-index="${i}" aria-pressed="${isDone}" aria-label="Mark ${d.day} complete">✕</button>
            <span class="stamp-label">${isRest ? "Rest" : isDone ? "Done" : "Open"}</span>
          </div>
        </article>
      `;
    })
    .join("");

  el.querySelectorAll(".stamp-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = btn.dataset.index;
      const lp2 = getLevelProgress(level);
      lp2[i] = !lp2[i];
      saveProgress();
      renderAll(level);
    });
  });
}

function renderNotes(level) {
  const notes = {
    beginner: "Move to the Gold Corner once you can hold a full week of jab-cross combinations with relaxed shoulders and steady footwork — not just get through the rounds, but control them.",
    intermediate: "Move to the Red Corner once controlled sparring feels calm rather than chaotic, and your conditioning holds up through the final round, not just the first three.",
    advanced: "This is a fight-camp template, not a forever pace. Cycle back to lighter weeks regularly, and always train sparring and high-intensity days under qualified supervision.",
  };
  document.getElementById("notes-corner").innerHTML = `
    <h3>Corner Notes</h3>
    <p>${notes[level]}</p>
  `;
}

function renderAll(level) {
  activeLevel = level;
  document.querySelectorAll(".class-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.level === level);
  });
  renderLevelIntro(level);
  renderScorecard(level);
  renderFightCard(level);
  renderNotes(level);
}

document.querySelectorAll(".class-tab").forEach((tab) => {
  tab.addEventListener("click", () => renderAll(tab.dataset.level));
});

renderAll(activeLevel);
