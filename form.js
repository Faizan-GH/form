document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let status = document.getElementById("status");

    if (name === "" || email === "" || message === "") {
        status.style.color = "red";
        status.textContent = "All fields are required!";
        return;
    }

    status.style.color = "green";
    status.textContent = "Form submitted successfully!";

    // Clear form
    document.getElementById("contactForm").reset();
});