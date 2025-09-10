document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", () => {
        if (button.textContent.includes("Freemium")) {
            alert("✅ You are now using the Freemium Plan!");
        } else if (button.textContent.includes("Premium")) {
            alert("🌟 You are now using the Premium Plan!");
        }
        window.location.href = "index.html"; // Redirect to home
    });
});
document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", () => {
        alert("This is a prototype. Payment system coming soon!");
    });
});