var quotes = []
var userQuotes = [];
var shownQuotes = [];
var onlyUser = false;
var q;
var quoteList = document.querySelector(".quoteList");
var searchinput = document.querySelector(".searchinput");
var emptyText = document.querySelector(".emptytext");
var viewedPage = 0;
var limit = 15;
const searchbtn = document.querySelector(".searchbtn");
var userOnlyBtn = document.querySelector(".userOnlyBtn");

var nextbtn = document.querySelector('.next')
var previousbtn = document.querySelector('.previous')
var viewedspan = document.querySelector('p span.current')
var limitspan = document.querySelector('p span.limit')
var loginref = document.querySelector('.loginref');


async function getQuotes(param) {
    try {
        quotes = [];
        userQuotes = [];
        q = "";
        var response = await fetch(`https://dummyjson.com/quotes?limit=0`);
        var data = await response.json();

        var userQuotesResponse = await fetch(`https://reeldev.hu/api/6b127f03b15ee265479297/userquotes`);
        var userQuotesData = await userQuotesResponse.json();
        if (!param) {
            for (let i = 0; i < data.quotes.length; i++) {
                q = new Quote(data.quotes[i].author, data.quotes[i].quote);
                quotes.push(q);
            }
            for (let i = 0; i < userQuotesData.length; i++) {
                q = new Quote(userQuotesData[i].author, userQuotesData[i].quote)
                userQuotes.push(q)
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
                    userQuotes.push(q);
                }
            }
        }
    } catch (error) {
        showModal('danger', 'Error', error + " - is CORS enabled?")
    }
}

function showQuotes() {
    quoteList.innerHTML = "";
    if (onlyUser) {
        shownQuotes = userQuotes;
    }
    else {
        shownQuotes = quotes.concat(userQuotes);
    }
    var allQuotes = shownQuotes;
    var loadstart = viewedPage * limit
    var loadend = Math.min(viewedPage * limit + limit, allQuotes.length)
    viewedspan.innerHTML = `${loadstart + 1} - ${loadend}`
    limitspan.innerHTML = allQuotes.length;

    if (allQuotes.length > 0) {

        for (let i = loadstart; i < loadend; i++) {
            if (isLogged) {
                var favorited = false;
                for (let j = 0; j < favquotes.length; j++) {
                    if (favquotes[j].getQuote() == allQuotes[i].getQuote()) favorited = true;
                }
            }
            quoteList.innerHTML += `
                <div class="quoteItem" >
                    <div class="quoteText">
                        <div class="quote">
                        ❝${allQuotes[i].getQuote()}❞
                        </div>
                        <div class="author">&bull; ${allQuotes[i].getAuthor()}</div>
                    </div>
                    <div class="quoteBtns">
                        <button type="button" class="btn ${(!favorited) ? `btn-outline-warning" onclick="favorite(${i})">Favorite</button>` : `btn-warning" onclick="favorite(${i})" disabled>Favorited</button>`}
                    </div>
                </div>
                `
        }
    }
    else {
        quoteList.innerHTML = `<p class="fs-3 text-secondary text-center emptytext">No quotes or authors matched the search query.</p>`;
    }

    if (allQuotes.length < limit || (viewedPage + 1) * limit >= allQuotes.length) {
        nextbtn.classList.add('disabled')
    }
    else {
        nextbtn.classList.remove('disabled')
    }
    if (viewedPage == 0) {
        previousbtn.classList.add('disabled')
    }
    if (viewedPage > 0) {
        previousbtn.classList.remove('disabled')
    }
}
var favquotes, fq;
async function loadFavQuotes() {
    try {
        favquotes = [];
        fq = "";
        var response = await fetch(`https://reeldev.hu/api/6b127f03b15ee265479297/favoritedquotes`);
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

async function favorite(index) {
    if (isLogged) {
        var alreadyFavorited = false;
        loginref.classList.add('d-none')
        try {
            var response = await fetch(`https://reeldev.hu/api/6b127f03b15ee265479297/favoritedquotes`);
            var data = await response.json();
            for (let i = 0; i < data.length; i++) {
                if (data[i].favoritedquote == shownQuotes[index].getQuote()) {
                    if (data[i].favoritedby == loggedUser.getAPIId()) {
                        alreadyFavorited = true;
                    }
                }
            }
        } catch (error) {
            showModal('danger', 'Error', error + " - is CORS enabled?")
        }

        if (!alreadyFavorited) {
            try {
                var response = await fetch("https://reeldev.hu/api/6b127f03b15ee265479297/favoritedquotes", {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json"
                    },
                    body: JSON.stringify({
                        "favoritedquote": shownQuotes[index].getQuote(),
                        "favoritedauthor": shownQuotes[index].getAuthor(),
                        "favoritedby": loggedUser.getAPIId()
                    })
                });
                var data = await response.json();
                if (data["message"] == "Data created") {
                    showModal("success", "Success", "Quote successfully added to your favorites!")
                    await loadFavQuotes()
                    showQuotes()
                }
            } catch (error) {
                showModal('danger', 'Error', error + " - is CORS enabled?");
            }
        }
        else showModal("danger", "Error", "You have already favorited this quote.")
    }
    else {
        loginref.classList.remove('d-none')
        showModal("danger", "Error", "You must be logged in to do this!")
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

userOnlyBtn.addEventListener('click', () => {
    onlyUser = !onlyUser;
    viewedPage = 0;
    if (onlyUser) {
        userOnlyBtn.classList.remove("btn-outline-dark");
        userOnlyBtn.classList.add("btn-dark");
    }
    else {
        userOnlyBtn.classList.remove("btn-dark");
        userOnlyBtn.classList.add("btn-outline-dark");
    }
    showQuotes();
})


loginref.addEventListener('click', () => {
    window.location.replace("login.html")
})

document.addEventListener('DOMContentLoaded', async () => {
    await getQuotes();
    if (isLogged) await loadFavQuotes();
    showQuotes(viewedPage)
})