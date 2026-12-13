const marqueeTop = document.querySelector(".marqueeTop")
const marqueeBottom = document.querySelector(".marqueeBottom")
const topQuote = document.querySelector(".topQuote")
const bottomQuote = document.querySelector(".bottomQuote")
var rndquote, rnduserquote;

async function getRandomQuote() {
    try {
        var response = await fetch("https://dummyjson.com/quotes/random");
        var response2 = await fetch("https://dummyjson.com/quotes/random");
        var data = await response.json();
        var data2 = await response2.json();
        rndquote = new Quote(data.author, data.quote);
        document.querySelector(".quoteRandom").innerHTML = `
        <p class="fw-bold fs-4 text-center pb-5 fadeInUp-animation">❝${rndquote.getQuote()}❞</p>
        <p class="text-dark-secondary authorName fs-5 text-end fadeInUp-animation"><em>&bull;${rndquote.getAuthor()}</em></p>
        `
        rndquote2 = new Quote(data2.author, data2.quote);
        document.querySelector(".quoteRandom2").innerHTML = `
        <p class="fw-bold fs-4 text-center py-5 fadeInUp-animation">❝${rndquote2.getQuote()}❞</p>
        <p class="text-dark-secondary authorName fs-5 text-end fadeInUp-animation"><em>&bull;${rndquote2.getAuthor()}</em></p>
        `
    } catch (error) {
        showModal('danger', 'Error', error + " - is CORS enabled?")
    }
}

async function getRandomUserQuote() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f04ca96a920033744/userquotes");
        var data = await response.json();
        var digit = Math.floor(Math.random() * data.length);
        rnduserquote = new Quote(data[digit].author, data[digit].quote);
        document.querySelector(".quoteUserRandom").innerHTML = `
        <h2 class="fw-bold fs-4 text-center pb-5 fadeInUp-animation">❝${rnduserquote.getQuote()}❞</h2>
        <p class="text-dark-secondary authorName fs-5 text-end fadeInUp-animation"><em>&bull;${rnduserquote.getAuthor()}</em></p>
        `
    } catch (error) {
        showModal('danger', 'Error', error + " - is CORS enabled?")
    }
}

getRandomQuote();
getRandomUserQuote();