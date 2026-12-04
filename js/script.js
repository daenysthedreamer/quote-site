var author, quote;

async function getRandomQuote() {
    try {
        var response = await fetch("https://dummyjson.com/quotes/random");
        var data = await response.json();
        quote = data.quote;
        author = data.author;
        document.querySelector(".quoteRandom").innerHTML = `
        <h2 class="fs-1 py-5 fadeInUp-animation">Quote Of The Moment</h2>
        <h2 class="fw-bold text-center py-5 fadeInUp-animation">❝${quote}❞</h2>
        <p class="text-dark-secondary fs-3 text-end fadeInUp-animation"><em>&bull;${author}</em></p>
        `
    } catch (error) {
        alert(error)
    }
}


getRandomQuote();