
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const forgotForm = document.getElementById("forgotForm");

const formTitle = document.getElementById("formTitle");
const formDescription = document.getElementById("formDescription");

const message = document.getElementById("message");

const loginOptions = document.getElementById("loginOptions");
const switchForm = document.getElementById("switchForm");

const registerLink = document.getElementById("registerLink");
const forgotLink = document.getElementById("forgotLink");


// SWITCH FORMS

function showForm(form) {

    loginForm.classList.add("hidden");
    registerForm.classList.add("hidden");
    forgotForm.classList.add("hidden");

    loginOptions.classList.add("hidden");
    switchForm.classList.add("hidden");

    message.textContent = "";

    if (form === "login") {

        loginForm.classList.remove("hidden");
        loginOptions.classList.remove("hidden");
        switchForm.classList.remove("hidden");

        formTitle.textContent = "Welcome Back";
        formDescription.textContent =
            "Sign in to access your customer dashboard.";

        switchForm.innerHTML =
            `Don't have an account? <a href="#" id="registerLink">Create Account</a>`;

document.getElementById("registerLink").onclick = (e) => {
    e.preventDefault();
    showForm("register");
};

    }

if (form === "register") {

    registerForm.classList.remove("hidden");
    switchForm.classList.remove("hidden");

    formTitle.textContent = "Create Account";
    formDescription.textContent =
        "Join ELAM DIGITAL STUDIO and manage your projects.";

    switchForm.innerHTML =
        `Already have an account? <a href="#" id="loginLink">Sign In</a>`;

    document.getElementById("loginLink").onclick = (e) => {
        e.preventDefault();
        showForm("login");
    };

}

if (form === "forgot") {

    forgotForm.classList.remove("hidden");

    formTitle.textContent = "Reset Password";
    formDescription.textContent =
        "Enter your email to request password recovery.";

    switchForm.classList.remove("hidden");

    switchForm.innerHTML =
        `<a href="#" id="backLogin">Back to Login</a>`;

    document.getElementById("backLogin").onclick = (e) => {
        e.preventDefault();
        showForm("login");
    };

}
}

registerLink.addEventListener("click", (e) => {
    e.preventDefault();
    showForm("register");
});

forgotLink.addEventListener("click", (e) => {
    e.preventDefault();
    showForm("forgot");
});


// REGISTRATION

registerForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();

    const password = document.getElementById("registerPassword").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
        message.textContent = "Password must have at least 8 characters.";
        return;
    }

    if (password !== confirm) {
        message.textContent = "Passwords do not match.";
        return;
    }

    const users = JSON.parse(localStorage.getItem("demoUsers") || "[]");

    const existing = users.find(user => user.email === email);

    if (existing) {
        message.textContent = "This email is already registered.";
        return;
    }

    // DEMO ONLY: never store real passwords in localStorage.

    message.textContent =
        "This demo does not securely create accounts. Connect Supabase before enabling registration.";

});


// LOGIN

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    message.textContent =
        "Demo login is not connected. Connect Supabase to enable secure sign-in.";

});


// FORGOT PASSWORD

forgotForm.addEventListener("submit", function (e) {

    e.preventDefault();

    message.textContent =
        "Password recovery is not connected yet. Set up Supabase authentication to enable it.";

});