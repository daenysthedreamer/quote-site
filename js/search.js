var quotes = []
var q, originalParam;
var quoteList = document.querySelector(".quoteList");
var searchinput = document.querySelector(".searchinput");
var emptyText = document.querySelector(".emptytext");
var viewedPage = 1;
const searchbtn = document.querySelector(".searchbtn");


async function getQuotes(limit, skip, param) {
    try {
        quotes = [];
        q = "";
        if (!param) {
            var response = await fetch(`https://dummyjson.com/quotes?limit=${limit}&skip=${skip}`);
            var data = await response.json();
            for (let i = 0; i < data.quotes.length; i++) {
                q = new Quote(data.quotes[i].author, data.quotes[i].quote);
                quotes.push(q);
            }
        }
        else if (param) {
            originalParam = param;
            var response = await fetch(`https://dummyjson.com/quotes`);
            var data = await response.json();
            for (let i = 0; i < data.quotes.length; i++) {
                if (data.quotes[i].quote.toLowerCase().includes(param.toLowerCase()) || data.quotes[i].author.toLowerCase().includes(param.toLowerCase())) {
                    if (quotes.length == limit) return;
                    q = new Quote(data.quotes[i].author, data.quotes[i].quote);
                    quotes.push(q);
                }
            }
        }
    } catch (error) {
        alert(error)
    }
}

function showQuotes() {
    quoteList.innerHTML = "";
    if (quotes.length > 0) {
        for (let i = 0; i < quotes.length; i++) {
            quoteList.innerHTML += `
                <div class="quoteItem" >
                    <div class="quoteText">
                        <div class="quote">
                        ❝${quotes[i].getQuote()}❞
                        </div>
                        <div class="author">&bull; ${quotes[i].getAuthor()}</div>
                    </div>
                    <div class="quoteBtns">
                        <button type="button" class="btn btn-outline-warning" onclick="favorite()">Favorite</button>
                    </div>
                </div>
                `
        }
    }
}

searchbtn.addEventListener('click', async () => {
    quoteList.innerHTML = `<p class="fs-1 text-secondary text-center emptytext">Loading content...</p>`
    await getQuotes(10, 0, searchinput.value);
    showQuotes();
})

document.addEventListener('DOMContentLoaded', async () => {
    await getQuotes(10, 0);
    showQuotes()
})