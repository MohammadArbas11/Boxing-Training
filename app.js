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

/* ===================================================================
   REVISION 2 — Move Library + Weekly Planner
=================================================================== */

const MOVES = [
  { id: "jab", name: "Jab", cat: "Punches", motion: "jab", desc: "Lead hand snaps straight out and back — the range-finder for everything else." },
  { id: "cross", name: "Cross", cat: "Punches", motion: "cross", desc: "Rear hand drives straight through with a hip and shoulder turn." },
  { id: "hookLead", name: "Lead Hook", cat: "Punches", motion: "hookLead", desc: "Lead arm sweeps in a tight horizontal arc, elbow up." },
  { id: "hookRear", name: "Rear Hook", cat: "Punches", motion: "hookRear", desc: "Rear arm sweeps in behind the turn of the hips." },
  { id: "uppercutLead", name: "Lead Uppercut", cat: "Punches", motion: "uppercut", desc: "Short punch that drives upward through the centre line." },
  { id: "uppercutRear", name: "Rear Uppercut", cat: "Punches", motion: "uppercut", desc: "Rear-hand uppercut, loaded off the back leg." },
  { id: "jabcross", name: "Jab–Cross", cat: "Punches", motion: "jabcross", desc: "The 1-2 — the most-used combination in boxing." },
  { id: "combo3", name: "Jab–Cross–Hook", cat: "Punches", motion: "combo3", desc: "The classic 1-2-3, adding a hook off the cross." },
  { id: "bodyJab", name: "Body Jab", cat: "Punches", motion: "jab", desc: "Same mechanics as the jab, aimed low to the body." },
  { id: "bodyCross", name: "Body Cross", cat: "Punches", motion: "cross", desc: "Cross thrown with bent knees to change levels to the body." },

  { id: "slip", name: "Slip", cat: "Defense", motion: "slip", desc: "Small head movement off the centre line to avoid a straight punch." },
  { id: "weave", name: "Roll / Weave", cat: "Defense", motion: "weave", desc: "Duck under a hook in a smooth U-shape, come up on the far side." },
  { id: "parry", name: "Parry", cat: "Defense", motion: "parry", desc: "Deflect an incoming straight punch with a small hand redirect." },
  { id: "guardBlock", name: "High Guard Block", cat: "Defense", motion: "block", desc: "Hands up, elbows in — absorb punches on the gloves and forearms." },
  { id: "pullback", name: "Pull Counter", cat: "Defense", motion: "pullback", desc: "Lean back out of range, then return to punch." },
  { id: "duck", name: "Duck", cat: "Defense", motion: "duck", desc: "Bend the knees to drop the head straight down and under." },

  { id: "stepForward", name: "Step Forward", cat: "Footwork", motion: "stepForward", desc: "Lead foot steps first, rear foot follows — close distance." },
  { id: "stepBack", name: "Step Back", cat: "Footwork", motion: "stepBack", desc: "Rear foot steps first, lead foot follows — create distance." },
  { id: "pivot", name: "Pivot", cat: "Footwork", motion: "pivot", desc: "Turn on the lead foot to change the angle on an opponent." },
  { id: "shuffle", name: "Lateral Shuffle", cat: "Footwork", motion: "shuffle", desc: "Small side-to-side steps, staying balanced and square." },
  { id: "circleOut", name: "Circle Out", cat: "Footwork", motion: "circle", desc: "Move on a curved path to exit the corner or ropes." },

  { id: "skipRope", name: "Skip Rope", cat: "Conditioning", motion: "skip", desc: "Classic jump rope work for rhythm, calves, and timing." },
  { id: "shadowRound", name: "Shadowboxing Round", cat: "Conditioning", motion: "shadow", desc: "Full round of shadowboxing — combos, movement, defense, at pace." },
  { id: "sprintInterval", name: "Sprint Interval", cat: "Conditioning", motion: "sprint", desc: "Short, hard sprint efforts with rest between." },
  { id: "burpees", name: "Burpees", cat: "Conditioning", motion: "burpee", desc: "Full-body conditioning move — squat, plank, jump." },
  { id: "mountainClimbers", name: "Mountain Climbers", cat: "Conditioning", motion: "climber", desc: "Alternating knee drive from a plank position." },
  { id: "jumpSquats", name: "Jump Squats", cat: "Conditioning", motion: "jumpSquat", desc: "Explosive squat-to-jump for leg power and conditioning." },

  { id: "plank", name: "Plank Hold", cat: "Core & Strength", motion: "plank", desc: "Isometric core hold — straight line from shoulders to heels." },
  { id: "russianTwist", name: "Russian Twist", cat: "Core & Strength", motion: "twist", desc: "Seated rotation to build the core used in punching power." },
  { id: "pushup", name: "Push-Up", cat: "Core & Strength", motion: "pushup", desc: "Standard push-up for chest, shoulders, and triceps." },
  { id: "medBallSlam", name: "Medicine Ball Slam", cat: "Core & Strength", motion: "slam", desc: "Overhead slam for explosive core and shoulder power." },
];

const CATEGORIES = ["All", "Punches", "Defense", "Footwork", "Conditioning", "Core & Strength"];
const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const PLANNER_KEY = "ring-schedule-planner-v1";

let plan = loadPlan();
let libraryFilter = "All";
let libraryQuery = "";
let activeSection = "programs";
let pickerDay = null;

function loadPlan() {
  try {
    const raw = localStorage.getItem(PLANNER_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    DAYS_OF_WEEK.forEach((d) => { if (!parsed[d]) parsed[d] = []; });
    return parsed;
  } catch (e) {
    const empty = {};
    DAYS_OF_WEEK.forEach((d) => { empty[d] = []; });
    return empty;
  }
}

function savePlan() {
  try { localStorage.setItem(PLANNER_KEY, JSON.stringify(plan)); } catch (e) { /* ignore */ }
}

function moveById(id) { return MOVES.find((m) => m.id === id); }

/** Shared looping stick-figure SVG, animated via CSS based on data-motion on the wrapper. */
function stickFigureSVG(motion) {
  return `
    <svg class="move-icon" data-motion="${motion}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <g class="fig-group">
        <circle class="fig-head" cx="50" cy="18" r="7"></circle>
        <line class="fig-torso" x1="50" y1="25" x2="50" y2="58"></line>
        <line class="fig-legL" style="transform-origin:46px 58px" x1="46" y1="58" x2="38" y2="90"></line>
        <line class="fig-legR" style="transform-origin:54px 58px" x1="54" y1="58" x2="62" y2="90"></line>
        <line class="fig-armL" style="transform-origin:42px 32px" x1="42" y1="32" x2="24" y2="48"></line>
        <line class="fig-armR" style="transform-origin:58px 32px" x1="58" y1="32" x2="76" y2="48"></line>
      </g>
    </svg>
  `;
}

/* ---------- Section switching (Programs / Library / Planner) ---------- */
document.querySelectorAll(".section-tab").forEach((tab) => {
  tab.addEventListener("click", () => switchSection(tab.dataset.section));
});

function switchSection(section) {
  activeSection = section;
  document.querySelectorAll(".section-tab").forEach((t) => t.classList.toggle("active", t.dataset.section === section));
  document.getElementById("section-programs").hidden = section !== "programs";
  document.getElementById("section-library").hidden = section !== "library";
  document.getElementById("section-planner").hidden = section !== "planner";
  if (section === "library") renderLibrary();
  if (section === "planner") renderPlanner();
}

/* ---------- Move Library ---------- */
function renderLibraryFilters() {
  const el = document.getElementById("library-filters");
  el.innerHTML = CATEGORIES.map(
    (c) => `<button class="filter-chip ${c === libraryFilter ? "active" : ""}" data-cat="${c}">${c}</button>`
  ).join("");
  el.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => { libraryFilter = btn.dataset.cat; renderLibrary(); });
  });
}

function filteredMoves() {
  return MOVES.filter((m) => {
    const inCat = libraryFilter === "All" || m.cat === libraryFilter;
    const inQuery = m.name.toLowerCase().includes(libraryQuery.toLowerCase());
    return inCat && inQuery;
  });
}

function renderLibrary() {
  renderLibraryFilters();
  const grid = document.getElementById("library-grid");
  const moves = filteredMoves();
  grid.innerHTML = moves
    .map(
      (m) => `
      <article class="move-card">
        <div class="move-icon-frame">${stickFigureSVG(m.motion)}</div>
        <p class="move-cat">${m.cat}</p>
        <h4>${m.name}</h4>
        <p class="move-desc">${m.desc}</p>
        <button class="move-add-btn" data-id="${m.id}">Add to plan</button>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".move-add-btn").forEach((btn) => {
    btn.addEventListener("click", () => openPicker(null, btn.dataset.id));
  });
}

/* ---------- Planner ---------- */
function renderPlanner() {
  const grid = document.getElementById("planner-grid");
  grid.innerHTML = DAYS_OF_WEEK.map((day) => {
    const items = plan[day] || [];
    const list = items.length
      ? items
          .map((id, idx) => {
            const m = moveById(id);
            if (!m) return "";
            return `
              <div class="planner-item">
                ${stickFigureSVG(m.motion)}
                <span>${m.name}</span>
                <button data-day="${day}" data-idx="${idx}" aria-label="Remove ${m.name}">✕</button>
              </div>`;
          })
          .join("")
      : `<p class="planner-empty">No drills yet</p>`;

    return `
      <div class="planner-day">
        <h3>${day}</h3>
        <div class="planner-list">${list}</div>
        <button class="planner-add-btn" data-day="${day}">+ Add drill</button>
      </div>
    `;
  }).join("");

  grid.querySelectorAll(".planner-add-btn").forEach((btn) => {
    btn.addEventListener("click", () => openPicker(btn.dataset.day, null));
  });
  grid.querySelectorAll(".planner-item button").forEach((btn) => {
    btn.addEventListener("click", () => {
      plan[btn.dataset.day].splice(Number(btn.dataset.idx), 1);
      savePlan();
      renderPlanner();
    });
  });
}

document.getElementById("clear-plan-btn").addEventListener("click", () => {
  DAYS_OF_WEEK.forEach((d) => { plan[d] = []; });
  savePlan();
  renderPlanner();
});

/* ---------- Picker modal (used from Library "Add to plan" and Planner "+ Add drill") ---------- */
const backdrop = document.getElementById("picker-backdrop");
let pickerFilter = "All";

function openPicker(day, presetMoveId) {
  if (day) {
    pickerDay = day;
    document.getElementById("picker-day").textContent = day;
    backdrop.hidden = false;
    renderPickerFilters();
    renderPickerList("");
    document.getElementById("picker-search").value = "";
    document.getElementById("picker-search").focus();
  } else if (presetMoveId) {
    // "Add to plan" from the library — ask which day via the same modal, pre-searched to this move.
    pickerDay = null;
    document.getElementById("picker-day").textContent = "choose a day";
    backdrop.hidden = false;
    renderPickerFilters();
    document.getElementById("picker-search").value = moveById(presetMoveId).name;
    renderDayPicker(presetMoveId);
  }
}

function renderPickerFilters() {
  const el = document.getElementById("picker-filters");
  el.innerHTML = CATEGORIES.map(
    (c) => `<button class="filter-chip ${c === pickerFilter ? "active" : ""}" data-cat="${c}">${c}</button>`
  ).join("");
  el.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      pickerFilter = btn.dataset.cat;
      renderPickerFilters();
      renderPickerList(document.getElementById("picker-search").value);
    });
  });
}

function renderPickerList(query) {
  const list = document.getElementById("picker-list");
  const moves = MOVES.filter((m) => {
    const inCat = pickerFilter === "All" || m.cat === pickerFilter;
    const inQuery = m.name.toLowerCase().includes(query.toLowerCase());
    return inCat && inQuery;
  });
  list.innerHTML = moves
    .map(
      (m) => `
      <button class="picker-row" data-id="${m.id}">
        ${stickFigureSVG(m.motion)}
        <span class="picker-row-text"><strong>${m.name}</strong><small>${m.cat}</small></span>
      </button>`
    )
    .join("");
  list.querySelectorAll(".picker-row").forEach((row) => {
    row.addEventListener("click", () => {
      if (pickerDay) {
        plan[pickerDay].push(row.dataset.id);
        savePlan();
        closePicker();
        renderPlanner();
      } else {
        renderDayPicker(row.dataset.id);
      }
    });
  });
}

function renderDayPicker(moveId) {
  const list = document.getElementById("picker-list");
  document.getElementById("picker-filters").innerHTML = "";
  list.innerHTML = DAYS_OF_WEEK.map(
    (day) => `<button class="picker-row" data-day="${day}"><span class="picker-row-text"><strong>${day}</strong></span></button>`
  ).join("");
  list.querySelectorAll(".picker-row").forEach((row) => {
    row.addEventListener("click", () => {
      plan[row.dataset.day].push(moveId);
      savePlan();
      closePicker();
      if (activeSection === "planner") renderPlanner();
    });
  });
}

function closePicker() {
  backdrop.hidden = true;
  pickerDay = null;
}

document.getElementById("picker-close").addEventListener("click", closePicker);
backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closePicker(); });
document.getElementById("picker-search").addEventListener("input", (e) => renderPickerList(e.target.value));

/* Library search box is added dynamically alongside the filter chips */
(function addLibrarySearch() {
  const section = document.getElementById("section-library");
  const search = document.createElement("input");
  search.className = "picker-search";
  search.placeholder = "Search the move library…";
  search.setAttribute("aria-label", "Search the move library");
  section.insertBefore(search, document.getElementById("library-filters"));
  search.addEventListener("input", (e) => { libraryQuery = e.target.value; renderLibrary(); });
})();
