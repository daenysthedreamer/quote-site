var author, quote;

async function getRandomQuote() {
    try {
        var response = await fetch("https://dummyjson.com/quotes/random");
        var data = await response.json();
        quote = data.quote;
        author = data.author;
        document.querySelector(".quote").innerHTML = `
        <h2 class="fw-bold text-center">❝${quote}❞</h2>
        <p class="text-dark-secondary fs-3 text-end"><em>&bull;${author}</em></p>
        `
    } catch (error) {
        alert(error)
    }
}


getRandomQuote();