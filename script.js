const questions = [
  {
    question: "What game are you playing today?",
    answers: [
      { text: "Valorant", scores: { aimPrecision: 1 } },
      { text: "CS2", scores: { aimPrecision: 1 } },
      { text: "Apex Legends", scores: { trackingControl: 1 } },
      { text: "Other FPS", scores: { rankedReady: 1 } }
    ]
  },
  {
    question: "How much time do you have to warm up?",
    answers: [
      { text: "5 minutes", scores: { quickReset: 2 } },
      { text: "10 minutes", scores: { quickReset: 1, aimPrecision: 1 } },
      { text: "15 minutes", scores: { rankedReady: 1 } },
      { text: "20+ minutes", scores: { rankedReady: 2 } }
    ]
  },
  {
    question: "How do you feel right now?",
    answers: [
      { text: "Fresh and focused", scores: { rankedReady: 1 } },
      { text: "A little slow", scores: { aimPrecision: 1 } },
      { text: "Tired or distracted", scores: { recovery: 2 } },
      { text: "Stressed but ready to grind", scores: { recovery: 1, rankedReady: 1 } }
    ]
  },
  {
    question: "What is your biggest issue today?",
    answers: [
      { text: "My aim feels shaky", scores: { aimPrecision: 2 } },
      { text: "My reaction feels slow", scores: { recovery: 1, rankedReady: 1 } },
      { text: "My tracking feels off", scores: { trackingControl: 2 } },
      { text: "My spray / recoil feels bad", scores: { trackingControl: 2 } }
    ]
  },
  {
    question: "What are you preparing for?",
    answers: [
      { text: "Just casual play", scores: { quickReset: 1 } },
      { text: "Ranked match", scores: { rankedReady: 2 } },
      { text: "Competitive / scrim", scores: { rankedReady: 2 } },
      { text: "I just want to practice", scores: { aimPrecision: 1, trackingControl: 1 } }
    ]
  },
  {
    question: "What kind of warm-up do you prefer?",
    answers: [
      { text: "Short and efficient", scores: { quickReset: 2 } },
      { text: "Slow and steady", scores: { recovery: 1, aimPrecision: 1 } },
      { text: "Intense and challenging", scores: { rankedReady: 2 } },
      { text: "Balanced", scores: { rankedReady: 1, aimPrecision: 1 } }
    ]
  },
  {
    question: "What is your skill level?",
    answers: [
      { text: "Beginner", scores: { recovery: 1 } },
      { text: "Intermediate", scores: { aimPrecision: 1 } },
      { text: "Experienced", scores: { rankedReady: 1 } },
      { text: "Very competitive", scores: { rankedReady: 2 } }
    ]
  },
  {
    question: "What do you need most before queueing?",
    answers: [
      { text: "Confidence", scores: { aimPrecision: 1 } },
      { text: "Consistency", scores: { recovery: 1, aimPrecision: 1 } },
      { text: "Speed", scores: { rankedReady: 1 } },
      { text: "Focus", scores: { recovery: 2 } }
    ]
  }
];

const results = {
  quickReset: {
    title: "Quick Reset Warm-up",
    description:
      "You do not need a long session today. A short and focused routine will help you get into the game without wasting energy.",
    plan: [
      "1 min basic crosshair movement",
      "2 min easy target flicks",
      "2 min simple tracking or recoil check",
      "Queue immediately after"
    ],
    focus: [
      "Wake up your hand",
      "Keep movement simple",
      "Do not overtrain before the match"
    ]
  },
  aimPrecision: {
    title: "Aim Precision Warm-up",
    description:
      "Your main goal today is to rebuild stable aim and clean crosshair control.",
    plan: [
      "3 min slow flick practice",
      "3 min single-shot precision practice",
      "4 min controlled burst shooting",
      "2 min calm pre-match reset"
    ],
    focus: [
      "Accuracy over speed",
      "Controlled mouse movement",
      "Stable first shot"
    ]
  },
  trackingControl: {
    title: "Tracking & Control Warm-up",
    description:
      "Today you should focus on smooth control instead of fast burst reactions.",
    plan: [
      "3 min smooth tracking",
      "3 min strafe-follow tracking",
      "4 min recoil control check",
      "2 min combined movement + aim"
    ],
    focus: [
      "Smooth hand motion",
      "Recoil awareness",
      "Control before aggression"
    ]
  },
  rankedReady: {
    title: "Ranked Ready Routine",
    description:
      "You are preparing for a serious session, so your warm-up should cover multiple areas without exhausting you.",
    plan: [
      "3 min basic mouse control",
      "4 min flick practice",
      "4 min tracking / reaction drills",
      "4 min recoil and burst control",
      "2 min mental reset before queue"
    ],
    focus: [
      "Balanced preparation",
      "Match-ready rhythm",
      "Confidence with control"
    ]
  },
  recovery: {
    title: "Full Recovery Routine",
    description:
      "You do not need pressure right now. Your goal is to slowly regain focus and rhythm before playing.",
    plan: [
      "2 min breathing and hand reset",
      "3 min easy movement practice",
      "3 min slow aim drills",
      "3 min recoil check",
      "2 min pause and refocus"
    ],
    focus: [
      "Calm down first",
      "Regain consistency",
      "Avoid forcing high-speed practice too early"
    ]
  }
};

let currentQuestionIndex = 0;
let scoreBoard = {
  quickReset: 0,
  aimPrecision: 0,
  trackingControl: 0,
  rankedReady: 0,
  recovery: 0
};

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const progressText = document.getElementById("progress-text");

const resultTitle = document.getElementById("result-title");
const resultDescription = document.getElementById("result-description");
const resultPlan = document.getElementById("result-plan");
const resultFocus = document.getElementById("result-focus");

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");
  currentQuestionIndex = 0;
  scoreBoard = {
    quickReset: 0,
    aimPrecision: 0,
    trackingControl: 0,
    rankedReady: 0,
    recovery: 0
  };
  showQuestion();
}

function showQuestion() {
  resetAnswerButtons();

  const currentQuestion = questions[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;
  progressText.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.addEventListener("click", () => selectAnswer(answer.scores));
    answerButtons.appendChild(button);
  });
}

function resetAnswerButtons() {
  answerButtons.innerHTML = "";
}

function selectAnswer(scores) {
  for (let key in scores) {
    scoreBoard[key] += scores[key];
  }

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  let topResult = "quickReset";
  let highestScore = -1;

  for (let key in scoreBoard) {
    if (scoreBoard[key] > highestScore) {
      highestScore = scoreBoard[key];
      topResult = key;
    }
  }

  const finalResult = results[topResult];

  resultTitle.textContent = finalResult.title;
  resultDescription.textContent = finalResult.description;

  resultPlan.innerHTML = "";
  finalResult.plan.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    resultPlan.appendChild(li);
  });

  resultFocus.innerHTML = "";
  finalResult.focus.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    resultFocus.appendChild(li);
  });
}

function restartQuiz() {
  startScreen.classList.add("active");
  quizScreen.classList.remove("active");
  resultScreen.classList.remove("active");
}
