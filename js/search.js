var quotes = []
var q;
var quoteList = document.querySelector(".quoteList");
var searchinput = document.querySelector(".searchinput");
var emptyText = document.querySelector(".emptytext");
var viewedPage = 0;
var limit = 15;
const searchbtn = document.querySelector(".searchbtn");

const myModal = new bootstrap.Modal('.modal')
var modalTitle = document.querySelector(".modal-title")
var modalHeader = document.querySelector(".modal-header")
var modalBody = document.querySelector(".modal-body")

var nextbtn = document.querySelector('.next')
var previousbtn = document.querySelector('.previous')
var viewedspan = document.querySelector('p span.current')
var limitspan = document.querySelector('p span.limit')


async function getQuotes(param) {
    try {
        quotes = [];
        q = "";
        var response = await fetch(`https://dummyjson.com/quotes?limit=0`);
        var data = await response.json();

        var userQuotesResponse = await fetch(`https://reeldev.hu/api/6b127f04ca96a920033744/userquotes`);
        var userQuotesData = await userQuotesResponse.json();
        if (!param) {
            for (let i = 0; i < data.quotes.length; i++) {
                q = new Quote(data.quotes[i].author, data.quotes[i].quote);
                quotes.push(q);
            }
            for (let i = 0; i < userQuotesData.length; i++) {
                q = new Quote(userQuotesData[i].author, userQuotesData[i].quote)
                quotes.push(q)
            }
        }
        else if (param) {
            for (let i = 0; i < data.quotes.length; i++) {
                if (data.quotes[i].quote.toLowerCase().includes(param.toLowerCase()) || data.quotes[i].author.toLowerCase().includes(param.toLowerCase())) {
                    q = new Quote(data.quotes[i].author, data.quotes[i].quote);
                    quotes.push(q);
                }
            }
            for (let i = 0; i < userQuotesData.length; i++) {
                if (userQuotesData[i].quote.toLowerCase().includes(param.toLowerCase()) || userQuotesData[i].author.toLowerCase().includes(param.toLowerCase())) {
                    q = new Quote(userQuotesData[i].author, userQuotesData[i].quote);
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

    var loadstart = viewedPage * limit
    var loadend = Math.min(viewedPage * limit + limit, quotes.length)
    viewedspan.innerHTML = `${loadstart + 1} - ${loadend}`
    limitspan.innerHTML = quotes.length;

    if (quotes.length > 0) {

        for (let i = loadstart; i < loadend; i++) {

            quoteList.innerHTML += `
                <div class="quoteItem" >
                    <div class="quoteText">
                        <div class="quote">
                        ❝${quotes[i].getQuote()}❞
                        </div>
                        <div class="author">&bull; ${quotes[i].getAuthor()}</div>
                    </div>
                    <div class="quoteBtns">
                        <button type="button" class="btn btn-outline-warning" onclick="favorite(${i})">Favorite</button>
                    </div>
                </div>
                `
        }
    }
    else {
        quoteList.innerHTML = `<p class="fs-3 text-secondary text-center emptytext">No quotes or authors matched the search query.</p>`;
    }

    if (quotes.length < limit || (viewedPage + 1) * limit >= quotes.length) {
        nextbtn.classList.add('disabled')
    }
    if (viewedPage == 0) {
        previousbtn.classList.add('disabled')
    }
    if (viewedPage > 0) {
        previousbtn.classList.remove('disabled')
    }
}

async function favorite(index) {
    if (isLogged) {
        try {
            var response = await fetch("https://reeldev.hu/api/6b127f04ca96a920033744/favoritedquotes", {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({
                    "favoritedquote" : quotes[index].getQuote(),
                    "favoritedauthor" : quotes[index].getAuthor(),
                    "favoritedby" : loggedUser.getAPIId()
                })
            });
            var data = await response.json();
            if (data["message"] == "Data created") {
                showModal("success", "Success", "Quote successfully added to your favorites!")
            }
        } catch (error) {
            alert(error);
        }
    }
}

nextbtn.addEventListener('click', () => {
    if (!nextbtn.className.includes("disabled")) {
        viewedPage++;
        showQuotes();
    }
})

previousbtn.addEventListener('click', () => {
    if (!previousbtn.className.includes("disabled")) {
        viewedPage--;
        showQuotes();
    }
})


searchbtn.addEventListener('click', async () => {
    quoteList.innerHTML = `<p class="fs-3 text-secondary text-center emptytext">Loading content...</p>`
    viewedPage = 0;
    nextbtn.classList.remove('disabled')
    previousbtn.classList.add('disabled')
    await getQuotes(searchinput.value);
    showQuotes(viewedPage);
})

function showModal(color, title, text) {
    modalHeader.classList.add(`bg-${color}`)
    modalTitle.innerHTML = title;
    modalBody.innerHTML = text;

    myModal.show();
}

document.querySelector('.btn-close').addEventListener('click', () => {
    setTimeout(() => {
        modalHeader.classList.remove(`bg-${color}`);
    }, 1000);
})

document.addEventListener('DOMContentLoaded', async () => {
    await getQuotes();
    showQuotes(viewedPage)
})