
console.log("DevOps Portfolio Website Loaded Successfully!");

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to: " + link.textContent);
    });
});
