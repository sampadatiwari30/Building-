 // Initialize Animations
        AOS.init({
            duration: 1000,
            once: true
        });

        // Smooth Scroll for "Explore More"
        document.querySelector('a[href="#what-we-do"]').addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('#what-we-do').scrollIntoView({
                behavior: 'smooth'
            });
        });

    window.addEventListener('load', function() {
        const overlay = document.getElementById('popup-overlay');
        const closeBtn = document.getElementById('closePopup');
        const exploreBtn = document.getElementById('popupExplore');

        // Show popup on load
        setTimeout(() => {
            overlay.classList.add('active');
        }, 800); // 0.8s delay for a professional feel

        // Function to close popup
        function hidePopup() {
            overlay.classList.remove('active');
        }

        // Close on X click
        closeBtn.addEventListener('click', hidePopup);

        // Close on button click
        exploreBtn.addEventListener('click', hidePopup);

        // Close when clicking outside the card
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                hidePopup();
            }
        });
    });
