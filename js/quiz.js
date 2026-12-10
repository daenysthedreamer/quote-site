const countdownQuiz = document.querySelector(".countdownQuiz");
const countdownNumber = document.querySelector(".countdownNumber");
const quizContent = document.querySelector(".quizContent");
const quizResults = document.querySelector(".quizResults");
const quizQuote = document.querySelector(".quizQuote");
const questionText = document.querySelector(".questionNumber");
const scoreText = document.querySelector(".score");
const timerText = document.querySelector(".timer");
const finalScore = document.querySelector(".finalScore");
const buttons = document.querySelectorAll(".answerButton");
const nextButton = document.querySelector(".nextButton");

var allQuotes = [];
var rightAuthor = "";
var questionNumber = 1;
var score = 0;
var timeLeft = 15;
var timer;
var count = 3;

function countdown() {
  if (count > 0) {
    countdownNumber.textContent = count;
    count--;
    setTimeout(countdown, 1000);
  } else {
    countdownQuiz.classList.add("d-none");
    startQuiz();
  }
}

async function startQuiz() {
  var response = await fetch("https://dummyjson.com/quotes?limit=100");
  var data = await response.json();
  allQuotes = data.quotes;
  quizContent.classList.remove("d-none");
  showQuestion();
}

function showQuestion() {
  var picked = [];
  var authors = [];
  while (picked.length < 3) {
    var randomQuote = allQuotes[Math.floor(Math.random() * allQuotes.length)];
    if (!authors.includes(randomQuote.author)) {
      picked.push(randomQuote);
      authors.push(randomQuote.author);
    }
  }

  for (var i = 0; i < 3; i++) {
    buttons[i].textContent = picked[i].author;
    buttons[i].className = "btn btn-outline-dark rounded-pill answerButton";
    buttons[i].disabled = false;
  }
  nextButton.classList.add("d-none");

  var question = picked[Math.floor(Math.random() * 3)];
  rightAuthor = question.author;
  quizQuote.textContent = "❝" + question.quote + "❞";
  questionText.textContent = questionNumber;

  timeLeft = 15;
  timerText.textContent = timeLeft;
  clearInterval(timer);
  timer = setInterval(sec, 1000);
}

function sec() {
  timeLeft--;
  timerText.textContent = timeLeft;
  if (timeLeft == 0) {
    showAnswers();
  }
}

function checkAnswer() {
  if (this.textContent == rightAuthor) {
    score++;
    scoreText.textContent = score;
  }
  showAnswers();
}

function showAnswers() {
  clearInterval(timer);
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    buttons[i].classList.remove("btn-outline-dark");
    if (buttons[i].textContent == rightAuthor) {
      buttons[i].classList.add("btn-success");
    } else {
      buttons[i].classList.add("btn-danger");
    }
  }
  nextButton.classList.remove("d-none");
}

function nextQuestion() {
  if (questionNumber == 5) {
    quizContent.classList.add("d-none");
    finalScore.textContent = score;
    quizResults.classList.remove("d-none");
  } else {
    questionNumber++;
    showQuestion();
  }
}

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", checkAnswer);
}
nextButton.addEventListener("click", nextQuestion);

countdown();
