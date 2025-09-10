// Change navbar style on scroll
window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// For any future animations or dynamic content
console.log("About page loaded successfully.");
