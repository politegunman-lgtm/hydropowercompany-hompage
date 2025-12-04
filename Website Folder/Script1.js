document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileBtn = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileBtn.classList.toggle('is-active');
        });
    }

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // --- Interactive Map Logic ---
    const mapPoints = document.querySelectorAll('.map-point');
    const mapDetails = document.getElementById('map-details');

    mapPoints.forEach(point => {
        point.addEventListener('click', function() {
            // Get data from data-attribute
            const info = this.getAttribute('data-info');
            
            // Update the details box with animation
            mapDetails.style.opacity = '0';
            setTimeout(() => {
                mapDetails.innerHTML = info + '<p class="legend"><span class="dot operational"></span> Operational <span class="dot planned"></span> Planned</p>';
                mapDetails.style.opacity = '1';
            }, 200);
        });
    });

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- Number Counter Animation (Investor Section) ---
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const runCounter = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = 200; // Lower is faster

            const updateCount = () => {
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger counter when scrolled into view
    const investorSection = document.getElementById('investors');
    
    window.addEventListener('scroll', () => {
        if(!hasCounted && window.scrollY + window.innerHeight > investorSection.offsetTop + 100) {
            runCounter();
            hasCounted = true;
        }
    });

});