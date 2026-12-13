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

function loadNav() {
    usernameItem.classList.toggle('d-none', !isLogged);
    usernameArea.classList.toggle('d-none', !isLogged);
    navRegister.classList.toggle('d-none', isLogged);
    navSignOut.classList.toggle('d-none', !isLogged);
    profileLinks.forEach(obj => {
        obj.href = (isLogged) ? "profile.html" : "login.html"
    })

    console.log(userjson)
    console.log(userjson.username)
    usernameArea.innerHTML = `<i class="bi bi-person me-2"></i>${userjson.username}`
}

navSignOut.addEventListener('click', () => {
    localStorage.clear();
})

usernameArea.addEventListener('click', () => {
    window.location.replace("profile.html")
})

document.addEventListener('DOMContentLoaded', loadNav());