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


//user.js
var user1 = new User("Feri99", "abc123");
var user2 = new User("Feri!", "def456");

console.assert(user1.getUsername() === "Feri99", "A getUsername() nem a megadott felhasználónevet adja vissza");
console.assert(user1.getAPIId() === "abc123", "A getAPIId() nem a megadott APIId-t adja vissza");
console.assert(user1.toString() === "{Feri99;abc123}", "A konstruktor adatbeállításaiban hiba van!");
console.assert(JSON.stringify(user1) === '{"username":"Feri99","APIId":"abc123"}', "A toJSON() hibás adatot ad vissza");

console.assert(user2.getUsername().includes("user"), "A setUsername() érvénytelen karaktert is beállít");

var user3 = new User("Péter", "1");
console.assert(user3.getUsername().includes("user"), "A setUsername() ékezetes betűnél nem user + számot állított be");

var user4 = new User("Fe ri", "2");
console.assert(user4.getUsername().includes("user"), "A setUsername() szóköznél nem user + számot állított be");

var user5 = new User("aaaaaaaaaaaaaaaaaaaaa", "4");
console.assert(user5.getUsername().includes("user"), "A setUsername() hosszú nevet is beállít");

var user6 = new User("", "5");
console.assert(user6.getUsername().includes("user"), "A setUsername() üres nevet is beállít");

user1.setUsername("Peti");
console.assert(user1.getUsername() === "Peti", "A setUsername() nem állítja be a felhasználónevet");

user1.setUsername("Peti_");
console.assert(user1.getUsername().includes("user"), "A setUsername() érvénytelen karaktert is beállít");

user1.setAPIId("xyz789");
console.assert(user1.getAPIId() === "xyz789", "A setAPIId() nem állítja be a helyes id-t");
console.assert(user1.toString() === `{${user1.getUsername()};xyz789}`, "A toString() metódus rossz adatot ír ki");