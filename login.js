
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (email === "" || password === "") {
        message.textContent = "Please enter Email ID and Password.";
        return;
    }

    // Demo login: accepts any non-empty email and password.
    // Replace with server-side authentication for real users.

    message.style.color = "green";
    message.textContent = "Login successful!";

    setTimeout(function() {
        window.location.href = "bus.html";
    }, 800);

});

