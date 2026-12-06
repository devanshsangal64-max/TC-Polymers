// TC Polymers - script.js
document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile menu open and close
    const menuToggle = document.querySelector("#menu-toggle");
    const navLinks = document.querySelector("#nav-links");
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    // 2. Back to top button appears after scrolling down
    const toTop = document.querySelector("#to-top");
    toTop.addEventListener("click", function () {
        window.scrollTo(0, 0);
    });

    // 3. Sections fade in when they come into view
    const blocks = document.querySelectorAll(".section .container, .cta-band .container");
    for (const block of blocks) {
        block.classList.add("reveal");
    }
    function showBlocks() {
        for (const block of blocks) {
            if (block.getBoundingClientRect().top < window.innerHeight - 60) {
                block.classList.add("visible");
            }
        }
    }
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            toTop.classList.add("show");
        } else {
            toTop.classList.remove("show");
        }
        showBlocks();
    });
    showBlocks();
});
