var user = localStorage.getItem("loggedInUser");
var isLogged = localStorage.getItem("loggedInUser") != null
var userjson = (isLogged ? JSON.parse(user) : "")
var loggedUser = (isLogged ? new User(userjson.username, userjson.APIId) : "")

var usernameItem = document.querySelector('.user')
var usernameArea = document.querySelector('.nav-item span');
var navBtns = document.querySelector('.btns')
var navRegister = document.querySelector('.navRegister')
var navSignOut = document.querySelector('.navSignOut')
var profileLinks = document.querySelectorAll('.profileLink')
var navQuizLink = document.querySelector('.nav-quiz')
var quizLinks = document.querySelectorAll('.quizLink')

const myModal = new bootstrap.Modal('.modal')
var modalTitle = document.querySelector(".modal-title")
var modalHeader = document.querySelector(".modal-header")
var modalBody = document.querySelector(".modal-body")

function loadNav() {
    usernameItem.classList.toggle('d-none', !isLogged);
    usernameArea.classList.toggle('d-none', !isLogged);
    navRegister.classList.toggle('d-none', isLogged);
    navSignOut.classList.toggle('d-none', !isLogged);
    navQuizLink.classList.toggle('d-none', !isLogged)
    profileLinks.forEach(obj => {
        obj.href = (isLogged) ? "profile.html" : "login.html"
    })
    quizLinks.forEach(obj => {
        obj.href = (isLogged) ? "quiz.html" : "login.html"
    })
    usernameArea.innerHTML = `<i class="bi bi-person me-2"></i>${userjson.username}`
}

function showModal(color, title, text) {
    modalHeader.classList.add(`bg-${color}`)
    modalTitle.innerHTML = title;
    modalBody.innerHTML = text;

    myModal.show();
}

document.querySelectorAll('.modal-footer button').forEach(obj => obj.addEventListener('click', () => {
    setTimeout(() => {
        modalHeader.className = "modal-header text-white"
    }, 500);
}))

navSignOut.addEventListener('click', () => {
    localStorage.clear();
})

usernameArea.addEventListener('click', () => {
    window.location.replace("profile.html")
})

document.addEventListener('DOMContentLoaded', loadNav());