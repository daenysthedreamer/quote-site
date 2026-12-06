var quotes = [];
var q;
var loadedQuotes = [];
var quoteList = document.querySelector(".quoteList");
var searchinput = document.querySelector(".searchinput");
var emptyText = document.querySelector(".emptytext");
const searchbtn = document.querySelector(".searchbtn");


async function getQuotes(limit, param) {
    try {
        if (!param) {
            var response = await fetch(`https://dummyjson.com/quotes?limit=${limit}`);
            var data = await response.json();
            for (let i = 0; i < data.quotes.length; i++) {
                q = new Quote(data.quotes[i].author, data.quotes[i].quote);
                quotes.push(q);
            }
        }
    } catch (error) {
        alert(error)
    }
}

function showQuotes() {
    quoteList.innerHTML = "";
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
                        <button type="button" class="btn btn-outline-danger">Danger</button>
                        <button type="button" class="btn btn-outline-warning">Warning</button>
                    </div>
                </div>
        `
    }
}

searchbtn.addEventListener('click', async () => {
    await getQuotes(10, searchinput.value);
    showQuotes();
})

document.addEventListener('DOMContentLoaded', async () => {
    await getQuotes(10);
    showQuotes()
})