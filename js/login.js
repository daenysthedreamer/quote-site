const registerbtn = document.querySelector(".registerbtn");
const loginbtn = document.querySelector(".loginbtn")
var username, password;
const myModal = new bootstrap.Modal('.modal')
var modalTitle = document.querySelector(".modal-title")
var modalHeader = document.querySelector(".modal-header")
var modalBody = document.querySelector(".modal-body")
var usernameInput = document.querySelector('.username');
var passwordInput = document.querySelector('.password');
var passwordAgainInput = document.querySelector('.passwordAgain');

registerbtn.addEventListener('click', () => {

    if (usernameInput.value != "" && passwordInput.value != "") {
        username = usernameInput.value;
        password = passwordInput.value;
        saveUser();
        usernameInput.value = passwordInput.value = passwordAgainInput.value = "";
    }
    else {
        alert("szia")
    }
})

loginbtn.addEventListener('click', async () => {
    if (usernameInput.value != "" && passwordInput.value != "") {
        username = usernameInput.value;
        password = passwordInput.value;
        var loginStatus = await loginUser(username, password);
        if (!(loginStatus instanceof User)) {
            alert("balhé")
        }
        else {
            showModal("success", "Success", "You have successfully logged in! Redirecting...")
            setTimeout(() => {
                window.location.replace("index.html")
            }, 1500);
        }
        usernameInput.value = passwordInput.value = "";
    }
    else {
        alert("szia")
    }
})

async function saveUser() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f04ca96a920033744/quoteusers", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                "username": username,
                "password": password,
            })
        });
        var data = await response.json();
        if (data["message"] == "Data created") {
            showModal("success", "Success", "Account successfully created!")
        }
    } catch (error) {
        alert(error);
    }
}

var loggedUser;
async function loginUser(username, password) {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f04ca96a920033744/quoteusers");
        var data = await response.json();
        var goodUser = false;
        var goodPassword = false;
        for (let i = 0; i < data.length; i++) {
            console.log(data[i])
            if (data[i].username == username) {
                goodUser = true;
                if (data[i].password == password) {
                    goodPassword = true;
                    loggedUser = new User(username, data[i].id);
                    localStorage.setItem("loggedInUser", JSON.stringify(loggedUser));
                }
            }
        }

        if (goodUser && goodPassword) return loggedUser;
        else if (goodUser && !goodPassword) return "Wrong password!"
        else if (!goodUser) return "User doesn't exist!"
    } catch (error) {
        alert (error);
    }
}


const typewriter = document.querySelector(".typewriter");
const typewriterText = typewriter.textContent;
let typewriterIndex = 0;
typewriter.textContent = "";

function reserveTypewriterWidth() {
    if (typewriter.style.minWidth || typewriter.offsetParent === null) return;
    typewriter.textContent = typewriterText;
    typewriter.style.minWidth = typewriter.offsetWidth + "px";
}

function typeLetter() {
    reserveTypewriterWidth();
    if (typewriterIndex < typewriterText.length) {
        typewriterIndex++;
        typewriter.textContent = typewriterText.slice(0, typewriterIndex);
        setTimeout(typeLetter, 150);
    } else {
        setTimeout(deleteLetter, 5000);
    }
}

function deleteLetter() {
    reserveTypewriterWidth();
    if (typewriterIndex > 0) {
        typewriterIndex--;
        typewriter.textContent = typewriterText.slice(0, typewriterIndex);
        setTimeout(deleteLetter, 100);
    } else {
        setTimeout(typeLetter, 500);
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

var registerSwitch = document.querySelector('.registerSwitch')
var currentState = (registerSwitch.innerHTML == "Log in!") // ha igaz, akkor register látszik, ha hamis, a login
registerSwitch.addEventListener('click', function swapState() {
    if (currentState) {
        registerSwitch.innerHTML = "Register!"
        document.querySelector(".loginModalTitle").innerHTML = "Sign into your account!"
        document.querySelector(".registerbtn").classList.toggle("d-none")
        document.querySelector(".loginbtn").classList.toggle("d-none")
        document.querySelector(".RegisterLabel").classList.toggle("d-none")
    }
    else {
        registerSwitch.innerHTML = "Log in!"
        document.querySelector(".loginModalTitle").innerHTML = "Sign up for an account!"
        document.querySelector(".registerbtn").classList.toggle("d-none")
        document.querySelector(".loginbtn").classList.toggle("d-none")
        document.querySelector(".RegisterLabel").classList.toggle("d-none")
    }
    currentState = (registerSwitch.innerHTML == "Log in!")
    passwordAgainInput.classList.toggle('d-none', !currentState)
})

typeLetter();