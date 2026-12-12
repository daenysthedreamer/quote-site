const newQuoteForm = document.querySelector(".newQuoteForm");
const newQuoteText = document.querySelector(".newQuoteText");
const newQuoteAuthor = document.querySelector(".newQuoteAuthor");

newQuoteForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const quote = newQuoteText.value;
    const author = newQuoteAuthor.value;
    let valid = true;

    if (quote === "") {
        newQuoteText.classList.add("is-invalid");
        valid = false;
    } else {
        newQuoteText.classList.remove("is-invalid");
    }

    if (author === "") {
        newQuoteAuthor.classList.add("is-invalid");
        valid = false;
    } else {
        newQuoteAuthor.classList.remove("is-invalid");
    }

    if (valid) {

    }
});
