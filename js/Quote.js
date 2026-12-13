class Quote {
    #author;
    #quote;

    constructor(author, quote) {
        this.setAuthor(author)
        this.setQuote(quote)
    }

    setAuthor(author) {
        this.#author = author;
    }
    setQuote(quote) {
        if (quote != "" && quote.length < 300) {
            this.#quote = quote;
        }
        else {
            this.#quote = "Unknown quote"
        }
    }

    getAuthor() {
        return this.#author
    }
    getQuote() {
        return this.#quote
    }

    toString() {
        return `{${this.getAuthor()};${this.getQuote()}}`
    }

}