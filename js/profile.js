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

    if ( quote.length < 20 || quote.length > 300 ) {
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

document.addEventListener('DOMContentLoaded', () => {
    authorSelf.innerHTML = loggedUser.getUsername();
})
