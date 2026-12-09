// ==========================================
// ELAM DIGITAL STUDIO - SUPABASE AUTHENTICATION
// ==========================================

const SUPABASE_URL = "https://dmznglvjciiyhxbaxxms.supabase.co";

const SUPABASE_KEY = "sb_publishable_Gakmj5-Zi6VLKby5rVpvSg_2_oTXxTK";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// ==========================================
// HTML ELEMENTS
// ==========================================

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const forgotForm = document.getElementById("forgotForm");

const formTitle = document.getElementById("formTitle");
const formDescription = document.getElementById("formDescription");

const message = document.getElementById("message");

const loginOptions = document.getElementById("loginOptions");
const switchForm = document.getElementById("switchForm");


// ==========================================
// DISPLAY MESSAGES
// ==========================================

function showMessage(text, success = false) {
    message.textContent = text;
    message.style.color = success ? "#22c55e" : "#ef4444";
}


// ==========================================
// SWITCH FORMS
// ==========================================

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
            `Don't have an account? <a href="#" data-form="register">Create Account</a>`;
    }

    else if (form === "register") {

        registerForm.classList.remove("hidden");
        switchForm.classList.remove("hidden");

        formTitle.textContent = "Create Account";

        formDescription.textContent =
            "Join ELAM DIGITAL STUDIO and manage your projects.";

        switchForm.innerHTML =
            `Already have an account? <a href="#" data-form="login">Sign In</a>`;
    }

    else if (form === "forgot") {

        forgotForm.classList.remove("hidden");
        switchForm.classList.remove("hidden");

        formTitle.textContent = "Reset Password";

        formDescription.textContent =
            "Enter your email to request password recovery.";

        switchForm.innerHTML =
            `<a href="#" data-form="login">Back to Login</a>`;
    }
}


// ==========================================
// FORM NAVIGATION
// ==========================================

switchForm.addEventListener("click", function(e) {

    const link = e.target.closest("[data-form]");

    if (!link) return;

    e.preventDefault();

    showForm(link.dataset.form);

});


// Original login page links

document.getElementById("registerLink")?.addEventListener("click", function(e) {
    e.preventDefault();
    showForm("register");
});

document.getElementById("forgotLink")?.addEventListener("click", function(e) {
    e.preventDefault();
    showForm("forgot");
});


// ==========================================
// CREATE ACCOUNT
// ==========================================

registerForm.addEventListener("submit", async function(e) {

    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();

    const email = document.getElementById("registerEmail").value.trim().toLowerCase();

    const password = document.getElementById("registerPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name) {
        showMessage("Please enter your name.");
        return;
    }

    if (!email) {
        showMessage("Please enter your email.");
        return;
    }

    if (password.length < 8) {
        showMessage("Your password must contain at least 8 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Your passwords do not match.");
        return;
    }

    const button = registerForm.querySelector('button[type="submit"]');

    if (button) button.disabled = true;

    showMessage("Creating your account...", true);

    try {

        const { data, error } = await supabaseClient.auth.signUp({

            email: email,

            password: password,

            options: {
                data: {
                    full_name: name
                }
            }

        });

        if (error) throw error;

        if (data.session) {

            showMessage("Account created successfully!", true);

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);

        } else {

            showMessage(
                "Account created! Check your email for a verification link.",
                true
            );

        }

    } catch (error) {

        showMessage(error.message);

    } finally {

        if (button) button.disabled = false;

    }

});


// ==========================================
// LOGIN
// ==========================================

loginForm.addEventListener("submit", async function(e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;

    const button = loginForm.querySelector('button[type="submit"]');

    if (button) button.disabled = true;

    showMessage("Signing you in...", true);

    try {

        const { data, error } = await supabaseClient.auth.signInWithPassword({

            email: email,

            password: password

        });

        if (error) throw error;

        showMessage("Login successful! Redirecting...", true);

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    } catch (error) {

        showMessage(error.message);

    } finally {

        if (button) button.disabled = false;

    }

});


// ==========================================
// FORGOT PASSWORD
// ==========================================

forgotForm.addEventListener("submit", async function(e) {

    e.preventDefault();

    const email = document.getElementById("forgotEmail").value.trim().toLowerCase();

    const button = forgotForm.querySelector('button[type="submit"]');

    if (button) button.disabled = true;

    showMessage("Sending password reset email...", true);

    try {

        const redirectURL =
            new URL("update-password.html", window.location.href).href;

        const { error } = await supabaseClient.auth.resetPasswordForEmail(

            email,

            {
                redirectTo: redirectURL
            }

        );

        if (error) throw error;

        showMessage(
            "Password reset instructions have been sent to your email.",
            true
        );

    } catch (error) {

        showMessage(error.message);

    } finally {

        if (button) button.disabled = false;

    }

});


// ==========================================
// INITIALIZE
// ==========================================

showForm("login");