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
var askedQuotes = [];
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

var favquotes, fq
async function loadFavQuotes() {
    try {
        favquotes = [];
        fq = "";
        var response = await fetch(`https://reeldev.hu/api/6b127f04ca96a920033744/favoritedquotes`);
        var data = await response.json();
        for (let i = 0; i < data.length; i++) {
            if (data[i].favoritedby == loggedUser.getAPIId()) {
                fq = new Quote(data[i].favoritedauthor, data[i].favoritedquote);
                favquotes.push(fq);
            }
        }
    } catch (error) {
        showModal('danger', 'Error', error + " - is CORS enabled?")
    }
}

async function startQuiz() {
  await loadFavQuotes()
  if (favquotes.length < 5) {
    showModal("danger", "Error", "You must have at least 5 quotes added to your favorites to start the quiz!")
    document.querySelector('.btn-secondary').addEventListener('click', () => {
      window.location.replace("search.html")
    })
    document.querySelector('.btn-close').addEventListener('click', () => {
      window.location.replace("search.html")
    })
  } else {
    try {
    var response = await fetch("https://dummyjson.com/quotes?limit=100");
    var data = await response.json();
    for (let i = 0; i < data.quotes.length; i++) {
      var q = new Quote(data.quotes[i].author, data.quotes[i].quote)
      allQuotes.push(q)
    }
    quizContent.classList.remove("d-none");
    showQuestion();
  } catch (error) {
    showModal('danger', 'Error', error + " - is CORS enabled?")
  }
  }
  
}

function showQuestion() {
  var question = favquotes[Math.floor(Math.random() * favquotes.length)];
  while (askedQuotes.includes(question.getQuote())) {
    question = favquotes[Math.floor(Math.random() * favquotes.length)];
  }
  askedQuotes.push(question.getQuote());

  var picked = [question.getAuthor()];
  while (picked.length < 3) {
    var a = allQuotes[Math.floor(Math.random() * allQuotes.length)].getAuthor();
    if (!picked.includes(a)) picked.push(a);
  }
  picked.sort(() => Math.random() - 0.5);

  for (var i = 0; i < 3; i++) {
    buttons[i].textContent = picked[i];
    buttons[i].className = "btn btn-outline-dark rounded-pill answerButton";
    buttons[i].disabled = false;
  }
  nextButton.classList.add("d-none");

  rightAuthor = question.getAuthor();
  quizQuote.textContent = "❝"   + question.getQuote() + "❞";
  questionText.textContent = questionNumber;

  timeLeft = 15;
  timerText.textContent = timeLeft;
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    timerText.textContent = timeLeft;
    if (timeLeft == 0) {
      showAnswers();
    }
  }, 1000);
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