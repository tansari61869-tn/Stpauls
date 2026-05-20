document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const mobileBtn = document.querySelector(".mobile-menu-btn");
    const mobileMenu = document.querySelector(".nav-menu-mobile");
    
    // Morphing Navbar Logic
    const handleScroll = () => {
        if (window.scrollY > 10) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initialize on page load
    
    // Mobile Navigation Toggle Logic
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("active");
        });
    }
});
