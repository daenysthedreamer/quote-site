var quote1 = new Quote("Feri", "A kávét úgy szeretem, mint a nőket");
var quote2 = new Quote("Valaki", "");

console.assert(quote1.getAuthor() === "Feri", "A kávét úgy szeretem, mint a nőket");
console.assert(quote1.getQuote() === "A kávét úgy szeretem, mint a nőket", "Az idézet nem egyezik");
console.assert(quote1.toString() === "{Feri;A kávét úgy szeretem, mint a nőket}", "A toString() nem megfelelő");

console.assert(quote2.getAuthor() === "Valaki", "A szerző nem egyezik");
console.assert(quote2.getQuote() === "Unknown quote", "A getQuote() metódus nem állítja át az üres quote-ot Unknown quote-ra");
console.assert(quote2.toString() === "{Valaki;Unknown quote}", "A toString() üres idézetnél nem megfelelő");

quote1.setAuthor("Peti");
console.assert(quote1.getAuthor() === "Peti", "A setAuthor() nem működik");

quote1.setQuote("Nem a cél a fontos, hanem az út");
console.assert(quote1.getQuote() === "Nem a cél a fontos, hanem az út", "A setQuote() nem működik");
console.assert(quote1.toString() === "{Peti;Nem a cél a fontos, hanem az út}", "A toString() setterek után nem megfelelő");

quote1.setQuote("");
console.assert(quote1.getQuote() === "Unknown quote", "A setQuote() üres szövegnél Unknown quote kellene");

quote1.setQuote("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");
console.assert(quote1.getQuote() === "Unknown quote", "A setQuote() túl hosszú szövegnél Unknown quote kellene");

quote2.setAuthor("Jancsi");
quote2.setQuote("Szeretem a tejet!");
console.assert(quote2.toString() === "{Jancsi;Szeretem a tejet!}", "A setterek után a toString() nem megfelelő");
