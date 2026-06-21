const programs = {
  gentle: {
    image: "./assets/gentle-system.png",
    url: "https://claireharts.gumroad.com/l/mkcph",
    title: "The Gentle Movement System for Women 40+",
    description:
      "A 7-day beginner program + 3 lifelong routines. 7–15 minutes a day. No gym. No jumping."
  },
  knees: {
    image: "./assets/bulletproof-knees.png",
    url: "https://claireharts.gumroad.com/l/strongknees",
    title: "Bulletproof Knees",
    description:
      "Simple daily movements designed with guidance from a professional knee physiotherapist to help support stronger, more stable knees and relieve existing pain — in just minutes a day at home."
  }
};

const questions = [
  {
    section: "About You",
    title: "How old are you?",
    name: "age",
    answers: [
      { label: "40–49", value: "40-49", product: "gentle", art: "age40" },
      { label: "50–59", value: "50-59", product: "gentle", art: "age50" },
      { label: "60–69", value: "60-69", product: "gentle", art: "age60" },
      { label: "70+", value: "70+", product: "gentle", art: "age70" }
    ]
  },
  {
    section: "Right Now",
    title: "Which sounds most like you right now?",
    name: "current",
    noteInput: {
      label: "Write your answer in your own words.",
      placeholder: "For example: I feel unsure on stairs, or I feel stiff when I wake up.",
      value: "own-words",
      product: "gentle",
      art: "personalPlan"
    },
    answers: [
      {
        label: "I sometimes feel dizzy or unsteady",
        value: "unsteady",
        product: "gentle",
        art: "unsteady",
        summary: "You shared that you sometimes feel dizzy or unsteady."
      },
      {
        label: "My knees, back, or joints hurt",
        value: "joints",
        product: "knees",
        art: "joints",
        summary: "You shared that your knees, back, or joints can bother you."
      },
      {
        label: "I don’t move as much as I want to",
        value: "low-movement",
        product: "gentle",
        art: "lowMovement",
        summary: "You also said you don’t move as much as you’d like to."
      },
      {
        label: "I want to lose extra weight",
        value: "weight",
        product: "gentle",
        art: "lighterBody",
        summary: "You mentioned that feeling lighter in your body is important for you."
      }
    ]
  },
  {
    section: "Goals",
    title: "What do you want to improve in your life?",
    name: "goal",
    noteInput: {
      label: "Add your own goal here too.",
      placeholder: "For example: I want to walk longer without feeling tired.",
      value: "own-goal",
      product: "gentle",
      art: "personalPlan"
    },
    answers: [
      {
        label: "I want to move more without getting tired so fast",
        value: "move-more",
        product: "gentle",
        art: "moveMore",
        summary: "It looks like you want to move more without exhausting yourself."
      },
      {
        label: "I want to reduce joint discomfort",
        value: "joint-comfort",
        product: "knees",
        art: "jointComfort",
        summary: "You selected joint discomfort as something you’d like to feel less limited by."
      },
      {
        label: "I want to lose extra weight",
        value: "weight",
        product: "gentle",
        art: "lighterBody",
        summary: "You mentioned that feeling lighter in your body matters to you."
      },
      {
        label: "I want more energy during the day",
        value: "energy",
        product: "gentle",
        art: "energy",
        summary: "And you want to have more energy during the day."
      },
      {
        label: "I want to improve my posture and feel more upright",
        value: "posture",
        product: "gentle",
        art: "posture",
        summary: "You also want to feel more upright in your posture."
      },
      {
        label: "I want to feel steady and confident again",
        value: "steady-confidence",
        product: "gentle",
        art: "confidence",
        summary: "You want movement to feel steady and confidence-building."
      }
    ]
  },
  {
    section: "What Gets In The Way",
    title: "What usually stops you from moving more?",
    name: "blocker",
    answers: [
      {
        label: "I feel tired before I even start",
        value: "tired",
        product: "gentle",
        art: "tired",
        summary: "You selected tiredness as one of the things that gets in the way."
      },
      {
        label: "I worry that exercise will hurt my knees or back",
        value: "worry-hurt",
        product: "knees",
        art: "worryHurt",
        summary: "You said you worry that exercise could bother your knees or back."
      },
      {
        label: "I don’t have enough time",
        value: "time",
        product: "gentle",
        art: "shortTime",
        summary: "Time is part of the challenge, so the plan should stay short."
      },
      {
        label: "I start, but I can’t stay consistent",
        value: "consistency",
        product: "gentle",
        art: "consistentRoutine",
        summary: "Consistency has been hard, which is why a simple routine matters."
      },
      {
        label: "I don’t know what exercises are safe for me",
        value: "safe",
        product: "knees",
        art: "helpChoosing",
        summary: "You selected safety as something you want to feel clearer about."
      },
      {
        label: "I lose motivation quickly",
        value: "motivation",
        product: "gentle",
        art: "routineProud",
        summary: "You also want something that feels easy enough to come back to."
      }
    ]
  },
  {
    section: "Time",
    title: "How much time can you realistically give yourself per day?",
    name: "time",
    answers: [
      { label: "7 minutes", value: "7", product: "gentle", art: "shortTime" },
      { label: "10 minutes", value: "10", product: "gentle", art: "shortTime" },
      { label: "15 minutes", value: "15", product: "gentle", art: "consistentRoutine" },
      { label: "20 minutes", value: "20", product: "gentle", art: "consistentRoutine" },
      { label: "I’m not sure yet", value: "unsure", product: "gentle", art: "helpChoosing" },
      { label: "It depends on the day", value: "depends", product: "gentle", art: "personalPlan" }
    ]
  },
  {
    section: "Movement Style",
    title: "What type of movement feels best for you?",
    name: "movement",
    answers: [
      { label: "Slow standing exercises", value: "standing", product: "gentle", art: "standingExercise" },
      { label: "Chair-friendly exercises", value: "chair", product: "gentle", art: "chairFriendly" },
      { label: "Gentle stretching", value: "stretching", product: "gentle", art: "gentleStretching" },
      { label: "Light strength exercises", value: "strength", product: "gentle", art: "lightStrength" },
      { label: "I need help choosing", value: "help", product: "gentle", art: "helpChoosing" },
      { label: "A gentle mix of everything", value: "mix", product: "gentle", art: "personalPlan" }
    ]
  },
  {
    section: "4 Weeks From Now",
    title: "What would make you feel proud in 4 weeks?",
    name: "proud",
    answers: [
      {
        label: "Walking more easily",
        value: "walking",
        product: "gentle",
        art: "walkingEasily",
        summary: "In four weeks, walking more easily would feel like a meaningful win."
      },
      {
        label: "Feeling less stiff in the morning",
        value: "less-stiff",
        product: "gentle",
        art: "lessStiff",
        summary: "Feeling less stiff in the morning would make a real difference for you."
      },
      {
        label: "Having more energy",
        value: "energy",
        product: "gentle",
        art: "energy",
        summary: "More energy is one of the changes you’d like to feel."
      },
      {
        label: "Feeling lighter in my body",
        value: "lighter",
        product: "gentle",
        art: "lighterProud",
        summary: "You want to feel lighter in your body, not pushed or punished."
      },
      {
        label: "Building a routine I can actually keep",
        value: "routine",
        product: "gentle",
        art: "routineProud",
        summary: "You want a routine that feels realistic enough to keep."
      },
      {
        label: "Feeling more confident in daily movement",
        value: "confidence",
        product: "gentle",
        art: "confidence",
        summary: "You want everyday movement to feel more confident again."
      }
    ]
  }
];

const state = {
  step: -1,
  answers: {},
  notes: {}
};

const screen = document.querySelector("#screen");
const quizTopbar = document.querySelector(".quiz-topbar");
const backButton = document.querySelector("#back-button");
const progressFill = document.querySelector("#progress-fill");
const sectionLabel = document.querySelector("#section-label");

function template(id) {
  return document.querySelector(id).content.cloneNode(true);
}

function render() {
  if (state.step === -1) return renderIntro();
  if (state.step >= questions.length) return renderLoadingThenResult();
  renderQuestion();
}

function renderIntro() {
  quizTopbar.hidden = true;
  backButton.hidden = true;
  progressFill.style.width = "0%";
  sectionLabel.textContent = "";
  screen.replaceChildren(template("#intro-template"));
}

function renderQuestion() {
  const question = questions[state.step];
  quizTopbar.hidden = false;
  sectionLabel.textContent = question.section;
  backButton.hidden = false;
  progressFill.style.width = `${((state.step + 1) / questions.length) * 100}%`;

  const fragment = template("#question-template");
  fragment.querySelector("#question-title").textContent = question.title;
  fragment.querySelector("#question-subtitle").textContent = question.subtitle || "";
  fragment.querySelector("#question-subtitle").hidden = !question.subtitle;

  const grid = fragment.querySelector("#answer-grid");
  grid.classList.toggle("two-col", question.answers.length >= 4);
  grid.classList.toggle("compact", question.answers.length > 4);

  question.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "answer-card";
    if (state.answers[question.name]?.value === answer.value) button.classList.add("selected");
    button.type = "button";
    button.innerHTML = `
      <div class="art ${answer.art}" aria-hidden="true">
        <img src="${imageForArt(answer.art)}" alt="" loading="eager" />
      </div>
      <span>${answer.label}</span>
    `;
    button.addEventListener("click", () => {
      state.answers[question.name] = answer;
      if (question.noteInput) {
        state.notes[question.name] = "";
      }
      state.step += 1;
      render();
    });
    grid.appendChild(button);
  });

  if (question.noteInput) renderNoteInput(fragment, question);

  screen.replaceChildren(fragment);
}

function renderNoteInput(fragment, question) {
  const note = fragment.querySelector("#question-note");
  note.hidden = false;
  note.innerHTML = `
    <label class="note-label" for="note-${question.name}">${question.noteInput.label}</label>
    <textarea id="note-${question.name}" rows="3" placeholder="${question.noteInput.placeholder}">${escapeHtml(
      state.notes[question.name] || ""
    )}</textarea>
    <button class="primary-button note-continue" type="button">Continue</button>
  `;

  const textarea = note.querySelector("textarea");
  const button = note.querySelector(".note-continue");
  textarea.addEventListener("input", () => {
    state.notes[question.name] = textarea.value;
    syncContinueButton(question, note);
  });
  button.addEventListener("click", () => {
    if (!canContinueWithNote(question)) return;
    state.answers[question.name] = {
      label: question.noteInput.label,
      value: question.noteInput.value,
      product: question.noteInput.product || "gentle",
      art: question.noteInput.art || "personalPlan"
    };
    state.step += 1;
    render();
  });
  syncContinueButton(question, note);
}

function syncContinueButton(question, root = document) {
  const button = root.querySelector(".note-continue");
  if (button) button.disabled = !canContinueWithNote(question);
  const note = root.classList?.contains("question-note") ? root : root.querySelector?.("#question-note");
  if (note) note.classList.toggle("selected", canContinueWithNote(question));
}

function canContinueWithNote(question) {
  return Boolean((state.notes[question.name] || "").trim().length >= 2);
}

function renderLoadingThenResult() {
  quizTopbar.hidden = false;
  sectionLabel.textContent = "Preparing your plan";
  progressFill.style.width = "100%";
  backButton.hidden = true;
  screen.replaceChildren(template("#loading-template"));
  window.setTimeout(renderResult, 1200);
}

function renderResult() {
  const key = chooseProgram();
  const program = programs[key];
  const alternateKey = key === "knees" ? "gentle" : "knees";
  const alternateProgram = programs[alternateKey];
  const fragment = template("#result-template");

  sectionLabel.textContent = "Your plan";
  fragment.querySelector("#result-summary").innerHTML = buildSummary();
  fragment.querySelector("#result-copy").textContent = "I think this is what you need.";
  fragment.querySelector("#result-image").src = program.image;
  fragment.querySelector("#result-image").alt = program.title;
  fragment.querySelector("#result-product-title").textContent = program.title;
  fragment.querySelector("#result-product-description").textContent = program.description;

  const primary = fragment.querySelector("#primary-cta");
  primary.href = program.url;
  primary.textContent = "Start my program";

  fragment.querySelector("#alternate-image").src = alternateProgram.image;
  fragment.querySelector("#alternate-image").alt = alternateProgram.title;
  fragment.querySelector("#alternate-title").textContent = alternateProgram.title;
  fragment.querySelector("#alternate-description").textContent = alternateProgram.description;

  const alternate = fragment.querySelector("#alternate-cta");
  alternate.href = alternateProgram.url;
  alternate.textContent = "Choose this instead";

  localStorage.setItem("claire-quiz-result", key);
  screen.replaceChildren(fragment);
}

function chooseProgram() {
  let kneeSignals = 0;
  Object.values(state.answers).forEach((answer) => {
    if (answer.product === "knees") kneeSignals += 1;
  });
  return kneeSignals >= 2 ? "knees" : "gentle";
}

function buildSummary() {
  const current = state.answers.current;
  const goal = state.answers.goal;
  const blocker = state.answers.blocker;
  const proud = state.answers.proud;
  const time = state.answers.time?.label?.toLowerCase();

  const lines = [];

  if (goal?.value === "move-more") {
    lines.push("Based on your answers, it looks like you want to move more without exhausting yourself.");
  } else if (goal?.value === "joint-comfort") {
    lines.push("Based on your answers, it looks like you want a gentler way to move when your joints feel sensitive.");
  } else if (goal?.value === "weight") {
    lines.push("Based on your answers, feeling lighter in your body is part of what matters to you.");
  } else if (goal?.value === "energy") {
    lines.push("Based on your answers, you want more energy during the day.");
  } else if (goal?.value === "posture") {
    lines.push("Based on your answers, feeling more upright is one of your main goals.");
  } else if (goal?.value === "steady-confidence") {
    lines.push("Based on your answers, you want movement to feel steady and confidence-building.");
  } else {
    lines.push("Based on your answers, it looks like you want a starting point that fits your body today.");
  }

  [current, blocker, proud].forEach((answer) => {
    if (answer?.summary && !lines.includes(answer.summary)) lines.push(answer.summary);
  });

  if (state.notes.current) lines.push(`You wrote: “${state.notes.current.trim()}”`);
  if (state.notes.goal) lines.push(`Your own goal: “${state.notes.goal.trim()}”`);

  if (state.answers.time?.value === "depends") {
    lines.push("You selected that it depends on the day, so your plan should stay flexible.");
  } else if (time && time !== "i’m not sure yet") {
    lines.push(`You selected ${time} a day, so your plan should feel small enough to actually begin.`);
  }

  return `<ul class="summary-list">${lines.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`;
}

function goBack() {
  if (state.step === -1) return;
  state.step = Math.max(-1, state.step - 1);
  render();
}

function imageForArt(type) {
  const base = "./assets/quiz-art-v4/";
  const map = {
    age40: "age-40.png",
    age50: "age-50.png",
    age60: "age-60.png",
    age70: "age-70.png",
    unsteady: "unsteady.png",
    joints: "joints.png",
    lowMovement: "low-movement.png",
    lighterBody: "lighter-body.png",
    moveMore: "move-more.png",
    jointComfort: "joint-comfort.png",
    energy: "energy.png",
    posture: "posture.png",
    tired: "tired.png",
    worryHurt: "worry-hurt.png",
    shortTime: "short-time.png",
    consistentRoutine: "consistent-routine.png",
    standingExercise: "standing-exercise.png",
    chairFriendly: "chair-friendly.png",
    gentleStretching: "gentle-stretching.png",
    lightStrength: "light-strength.png",
    helpChoosing: "help-choosing.png",
    walkingEasily: "walking-easily.png",
    lessStiff: "less-stiff.png",
    lighterProud: "lighter-proud.png",
    routineProud: "routine-proud.png",
    confidence: "confidence.png",
    personalPlan: "personal-plan.png"
  };
  return base + (map[type] || "personal-plan.png");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return entities[char];
  });
}

screen.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (!action) return;

  if (action === "start") {
    state.step = 0;
    render();
  }

  if (action === "restart") {
    state.step = -1;
    state.answers = {};
    state.notes = {};
    render();
  }
});

backButton.addEventListener("click", goBack);

render();
