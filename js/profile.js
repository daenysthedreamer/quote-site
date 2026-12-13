var submitbtn = document.querySelector(".submitbtn");
var newQuoteText = document.querySelector(".newQuoteText");
var authorSelf = document.querySelector(".authorSelf");
const myModal = new bootstrap.Modal('.modal')
var modalTitle = document.querySelector(".modal-title")
var modalHeader = document.querySelector(".modal-header")
var modalBody = document.querySelector(".modal-body")

submitbtn.addEventListener("click", () => {

    var quote = newQuoteText.value;
    var author = loggedUser.getUsername();

    var valid = true;

    if (quote.length < 20 || quote.length > 300) {
        newQuoteText.classList.add("is-invalid");
        document.querySelector('.invalid-feedback').classList.remove('d-none')
        valid = false;
    } else {
        newQuoteText.classList.remove("is-invalid");
        document.querySelector('.invalid-feedback').classList.add('d-none')
    }

    if (valid) {
        var q = new Quote(author, quote);
        saveQuote(q)
    }
});

var quotes, q
async function loadOwnQuotes() {
    try {
        quotes = [];
        q = "";
        var response = await fetch(`https://reeldev.hu/api/6b127f04ca96a920033744/userquotes`);
        var data = await response.json();
        for (let i = 0; i < data.length; i++) {
            if (data[i].author == loggedUser.getUsername()) {
                q = new Quote(data[i].author, data[i].quote);
                quotes.push(q);
            }
            
        }
    } catch (error) {
        alert(error)
    }
}

var quoteList = document.querySelector('.quote-list')
async function showOwnQuotes() {
    quoteList.innerHTML = `<p class="fs-4 text-secondary text-center emptytext">You haven't written any quotes yet.</p>`;
    await loadOwnQuotes()
    if (quotes.length > 0) {
        quoteList.innerHTML = "";
        for (let i = 0; i < quotes.length; i++) {
            quoteList.innerHTML += `
                <div class="quoteItem">
                    <div class="w-100">
                        <div class="quote">
                        ❝${quotes[i].getQuote()}❞
                        </div>
                        <div class="author text-end">&bull; ${quotes[i].getAuthor()}</div>
                    </div>
                </div>
                `
        }
    }
}

async function saveQuote(q) {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f04ca96a920033744/userquotes", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                "quote": q.getQuote(),
                "author": q.getAuthor(),
            })
        });
        var data = await response.json();
        if (data["message"] == "Data created") {
            showModal("success", "Success", "Quote successfully submitted!")
            newQuoteText.innerHTML = "";
            showOwnQuotes();
        }
    } catch (error) {
        alert(error);
    }
}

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
    authorSelf.innerHTML = loggedUser.getUsername();
    showOwnQuotes();
})
