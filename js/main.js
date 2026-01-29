// Main JavaScript for Tanzania National Parks Website

document.addEventListener('DOMContentLoaded', () => {
    console.log('Tanzania National Parks website loaded.');

    // Sticky Navbar integration (add class on scroll)
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Placeholder for mobile menu toggle (to be implemented if structure supports it)
    // const menuToggle = document.querySelector('.menu-toggle');
    // const navLinks = document.querySelector('.nav-links');

    // if (menuToggle) {
    //     menuToggle.addEventListener('click', () => {
    //         navLinks.classList.toggle('active');
    //     });
    // }
});
