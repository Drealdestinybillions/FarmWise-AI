document.getElementById("messageForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("✅ Your message has been sent successfully! We will get back to you soon.");
    document.getElementById("messageForm").reset();
});
