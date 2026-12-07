var rndquote;

async function getRandomQuote() {
    try {
        var response = await fetch("https://dummyjson.com/quotes/random");
        var data = await response.json();
        rndquote = new Quote(data.author, data.quote);
        document.querySelector(".quoteRandom").innerHTML = `
        <h2 class="fs-2 py-2">Quote Of The Moment</h2>
        <h2 class="fw-bold fs-4 text-center py-5 fadeInUp-animation">❝${rndquote.getQuote()}❞</h2>
        <p class="text-dark-secondary fs-5 text-end fadeInUp-animation"><em>&bull;${rndquote.getAuthor()}</em></p>
        `
    } catch (error) {
        alert(error)
    }
}

const typewriter = document.querySelector(".typewriter");
const typewriterText = typewriter.textContent;
let typewriterIndex = 0;
typewriter.textContent = "";

function reserveTypewriterWidth() {
    if (typewriter.style.minWidth || typewriter.offsetParent === null) return;
    typewriter.textContent = typewriterText;
    typewriter.style.minWidth = typewriter.offsetWidth + "px";
}

function typeLetter() {
    reserveTypewriterWidth();
    if (typewriterIndex < typewriterText.length) {
        typewriterIndex++;
        typewriter.textContent = typewriterText.slice(0, typewriterIndex);
        setTimeout(typeLetter, 150);
    } else {
        setTimeout(deleteLetter, 5000);
    }
}

function deleteLetter() {
    reserveTypewriterWidth();
    if (typewriterIndex > 0) {
        typewriterIndex--;
        typewriter.textContent = typewriterText.slice(0, typewriterIndex);
        setTimeout(deleteLetter, 100);
    } else {
        setTimeout(typeLetter, 500);
    }
}

getRandomQuote();
typeLetter();