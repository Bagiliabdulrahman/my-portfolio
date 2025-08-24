document.addEventListener('DOMContentLoaded', () => {

    // --- SELECTING ELEMENTS ---
    const header = document.querySelector('header');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    // We no longer need the navOverlay
    const allNavLinks = document.querySelectorAll('.nav-links li a');
    const sections = document.querySelectorAll('section');
    const tabs = document.querySelectorAll('.tab-btn');
    const all_content = document.querySelectorAll('.tab-panel');


    // MOBILE NAVIGATION & HEADER SCROLL EFFECTS

    // --- Function to close the mobile menu ---
    const closeMobileMenu = () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active'); 
        document.body.classList.remove('no-scroll');
    };

    // --- Hamburger Menu Toggle for Mobile ---
    hamburger.addEventListener('click', () => {
        const isMenuOpen = navLinks.classList.contains('active');
        if (isMenuOpen) {
            closeMobileMenu();
        } else {
            hamburger.classList.add('active');
            navLinks.classList.add('active');
            document.body.classList.add('no-scroll');
        }
    });

    // --- Close Mobile Menu When a Link is Clicked ---
    allNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // --- Header Effects & Active Link Highlighting on Scroll ---
    window.addEventListener('scroll', () => {
        // Handle Header Style Change
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Handle Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        allNavLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });

    // PAGE ANIMATIONS

    const typingText = document.getElementById('typing-text');
    if (typingText) {
        const roles = ['Software Engineer', 'Data Analyst', 'Python Developer', 'Problem Solver', 'Data Visualizer'];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typeSpeed = 120;
        const eraseSpeed = 60;
        const delay = 1500;

        function type() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                typingText.textContent = currentRole.substring(0, charIndex--);
            } else {
                typingText.textContent = currentRole.substring(0, charIndex++);
            }

            if (!isDeleting && charIndex === currentRole.length + 1) {
                isDeleting = true;
                setTimeout(type, delay);
            } else if (isDeleting && charIndex === -1) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(type, 500);
            } else {
                setTimeout(type, isDeleting ? eraseSpeed : typeSpeed);
            }
        }
        type();
    }

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px', threshold: 0.1 });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // INTERACTIVE COMPONENTS 

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            all_content.forEach(c => c.classList.remove('active'));
            all_content[index].classList.add('active');
        });
    });

    // FORM HANDLING 

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            try {
                const response = await fetch(e.target.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });
                if (response.ok) {
                    alert('Thank you! Your message has been sent successfully.');
                    e.target.reset();
                } else {
                    alert('Oops! There was a problem submitting your form.');
                }
            } catch (error) {
                console.error('Form submission error:', error);
                alert('An error occurred. Please try again later.');
            }
        });
    }
});