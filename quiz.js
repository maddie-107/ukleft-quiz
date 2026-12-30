
const outcomes = {
  1: {
    title: "The Dreamer",
    description: "You are imaginative, thoughtful and always looking beyond the ordinary."
  },
  2: {
    title: "The Explorer",
    description: "You love discovering new things and following your curiosity."
  },
  3: {
    title: "The Romantic",
    description: "You find beauty in little things and feel everything deeply."
  },
  4: {
    title: "The Observer",
    description: "You notice details that other people often miss."
  },
  5: {
    title: "The Creator",
    description: "You express yourself through ideas, imagination and originality."
  },
  6: {
    title: "The Adventurer",
    description: "You thrive on change, possibility and new experiences."
  },
  7: {
    title: "The Thinker",
    description: "You are curious, analytical and always asking questions."
  },
  8: {
    title: "The Free Spirit",
    description: "You value independence and doing things your own way."
  }
};

// Each answer awards one point to an outcome.
const questions = [
  {
    question: "How would you spend a free afternoon?",
    answers: [
      { text: "Writing or daydreaming", type: 1 },
      { text: "Going somewhere new", type: 2 },
      { text: "A cosy afternoon with someone", type: 3 },
      { text: "Watching the world go by", type: 4 }
    ]
  },
  {
    question: "Which environment appeals to you most?",
    answers: [
      { text: "An art-filled room", type: 5 },
      { text: "A quiet mountain trail", type: 6 },
      { text: "A library or bookshop", type: 7 },
      { text: "Somewhere completely unfamiliar", type: 8 }
    ]
  },
  {
    question: "Choose a word that feels like you.",
    answers: [
      { text: "Imaginative", type: 1 },
      { text: "Curious", type: 2 },
      { text: "Sentimental", type: 3 },
      { text: "Observant", type: 4 }
    ]
  },
  {
    question: "What matters most to you?",
    answers: [
      { text: "Self-expression", type: 5 },
      { text: "Freedom", type: 6 },
      { text: "Understanding", type: 7 },
      { text: "Independence", type: 8 }
    ]
  }
];

let currentQuestion = 0;
let scores = {};

function resetScores() {
  scores = {};
  Object.keys(outcomes).forEach(type => {
    scores[type] = 0;
  });
}

function startQuiz() {
  resetScores();
  currentQuestion = 0;

  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");

  showQuestion();
}

function showQuestion() {
  const q = questions[currentQuestion];

  document.getElementById("progress").textContent =
    `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

  document.getElementById("question").textContent = q.question;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;

    button.onclick = () => {
      scores[answer.type]++;
      currentQuestion++;

      if (currentQuestion < questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    };

    answersDiv.appendChild(button);
  });
}

function showResult() {
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");

  const winningType = Object.keys(scores).reduce((a, b) =>
    scores[a] >= scores[b] ? a : b
  );

  document.getElementById("result-title").textContent =
    outcomes[winningType].title;

  document.getElementById("result-description").textContent =
    outcomes[winningType].description;
}

function restartQuiz() {
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("start-screen").classList.remove("hidden");
}
  
