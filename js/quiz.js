const countdownQuiz = document.querySelector(".countdownQuiz");
const countdownNumber = document.querySelector(".countdownNumber");

let count = 3;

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

function startQuiz() {

}

countdown();
