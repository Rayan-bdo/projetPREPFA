// Vérification simple identifiant + mot de passe
// (exemple : identifiant = "rayan" et mot de passe = "123456")


const form = document.getElementById('loginForm');
const pwd = document.getElementById('password');
const toggle = document.getElementById('togglePwd');


// Toggle Afficher / Cacher le mot de passe
toggle.addEventListener('click', () => {
const shown = pwd.type === 'text';
pwd.type = shown ? 'password' : 'text';
toggle.textContent = shown ? 'Afficher' : 'Cacher';
});


// Vérification identifiants
form.addEventListener('submit', (e) => {
e.preventDefault();


if (!form.checkValidity()) {
const invalid = form.querySelector(':invalid');
if (invalid) invalid.focus();
return;
}


const username = form.user.value.trim();
const password = form.password.value;


// Identifiants attendus
const validUser = "rayan";
const validPass = "123456";


if (username === validUser && password === validPass) {
alert("Connexion réussie ! Bienvenue " + username + " ✨");
} else {
alert("Identifiant ou mot de passe incorrect ❌");
}
});