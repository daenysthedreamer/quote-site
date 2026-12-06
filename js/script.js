var rndquote;

async function getRandomQuote() {
    try {
        var response = await fetch("https://dummyjson.com/quotes/random");
        var data = await response.json();
        rndquote = new Quote(data.author, data.quote);
        document.querySelector(".quoteRandom").innerHTML = `
        <h2 class="fs-2 py-2 fadeInUp-animation">Quote Of The Moment</h2>
        <h2 class="fw-bold fs-4 text-center py-5 fadeInUp-animation">❝${rndquote.getQuote()}❞</h2>
        <p class="text-dark-secondary fs-5 text-end fadeInUp-animation"><em>&bull;${rndquote.getAuthor()}</em></p>
        `
    } catch (error) {
        alert(error)
    }
}

getRandomQuote();