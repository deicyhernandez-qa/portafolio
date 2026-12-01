const questions = [
  {
    prompt: "¿Qué edificio alberga la sede de la Presidencia de la Comunidad de Madrid?",
    answers: ["Palacio de Cibeles", "Real Casa de Correos", "Palacio Real"],
    correct: 1,
  },
  {
    prompt: "¿En qué parque se encuentra el famoso estanque grande junto al monumento a Alfonso XII?",
    answers: ["Casa de Campo", "Parque del Oeste", "Parque del Retiro"],
    correct: 2,
  },
  {
    prompt: "¿Cuál de estos museos forma parte del conocido Paseo del Arte?",
    answers: ["Museo del Prado", "Museo Sorolla", "Museo del Ferrocarril"],
    correct: 0,
  },
  {
    prompt: "¿Qué estación de tren madrileña destaca por su jardín tropical interior?",
    answers: ["Chamartín", "Atocha", "Príncipe Pío"],
    correct: 1,
  },
  {
    prompt: "¿Qué puerta da nombre a una de las plazas más conocidas del centro de Madrid?",
    answers: ["Puerta de Alcalá", "Puerta de Toledo", "Puerta de Bisagra"],
    correct: 0,
  },
];

const welcomeScreen = document.querySelector("#welcome");
const quizScreen = document.querySelector("#quiz");
const finishScreen = document.querySelector("#finish");
const startButton = document.querySelector("#start-button");
const continueButton = document.querySelector("#continue-button");
const questionCount = document.querySelector("#question-count");
const questionTitle = document.querySelector("#question-title");
const answersContainer = document.querySelector("#answers");
const scoreElement = document.querySelector("#score");
const progressTrack = document.querySelector(".progress-track");
const progressBar = document.querySelector("#progress");
const feedback = document.querySelector("#feedback");
const feedbackMessage = document.querySelector("#feedback-message");
const finalScore = document.querySelector("#final-score");

let questionIndex = 0;
let score = 0;
let answered = false;

function showScreen(screen) {
  [welcomeScreen, quizScreen, finishScreen].forEach((item) => {
    item.hidden = item !== screen;
  });
}

function renderQuestion() {
  const question = questions[questionIndex];
  answered = false;
  questionCount.textContent = `PREGUNTA ${questionIndex + 1} DE ${questions.length}`;
  questionTitle.textContent = question.prompt;
  scoreElement.textContent = String(score);
  progressTrack.setAttribute("aria-valuemax", String(questions.length));
  progressTrack.setAttribute("aria-valuenow", String(questionIndex + 1));
  progressBar.style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
  feedback.hidden = true;
  answersContainer.replaceChildren();

  question.answers.forEach((answer, answerIndex) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => selectAnswer(answerIndex));
    answersContainer.append(button);
  });

  questionTitle.focus();
}

function selectAnswer(answerIndex) {
  if (answered) return;
  answered = true;

  const question = questions[questionIndex];
  const answerButtons = [...answersContainer.querySelectorAll("button")];
  const isCorrect = answerIndex === question.correct;
  answerButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("is-correct");
    if (index === answerIndex && !isCorrect) button.classList.add("is-incorrect");
  });

  if (isCorrect) {
    score += 1;
    scoreElement.textContent = String(score);
    feedbackMessage.textContent = "¡Correcto! Has sumado 1 punto.";
  } else {
    feedbackMessage.textContent = `No era esa. La respuesta correcta es: ${question.answers[question.correct]}.`;
  }

  feedback.hidden = false;
  continueButton.focus();
}

function continueQuiz() {
  questionIndex += 1;
  if (questionIndex < questions.length) {
    renderQuestion();
    return;
  }

  progressTrack.setAttribute("aria-valuenow", String(questions.length));
  progressBar.style.width = "100%";
  finalScore.textContent = `Has conseguido ${score} de ${questions.length} puntos`;
  showScreen(finishScreen);
  document.querySelector("#finish-title").focus();
}

startButton.addEventListener("click", () => {
  showScreen(quizScreen);
  renderQuestion();
});

continueButton.addEventListener("click", continueQuiz);
