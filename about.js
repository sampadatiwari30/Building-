 AOS.init({ duration: 1000, once: true, easing: 'ease-in-out' });
        
        // Close mobile menu after clicking a link
        const navLinks = document.querySelectorAll('.nav-link');
        const menuToggle = document.getElementById('navbarNav');
        const bsCollapse = new bootstrap.Collapse(menuToggle, {toggle:false});
        navLinks.forEach((l) => {
            l.addEventListener('click', () => { if(window.innerWidth < 992) { bsCollapse.hide(); } });
        });