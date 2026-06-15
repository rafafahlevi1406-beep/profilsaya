(function() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if(mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    const scrollElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    scrollElements.forEach(el => observer.observe(el));

    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contactName')?.value.trim() || '';
            const email = document.getElementById('contactEmail')?.value.trim() || '';
            const message = document.getElementById('contactMessage')?.value.trim() || '';
            if(name && email && message) {
                alert(`Terima kasih ${name}, pesan Anda telah terkirim. Saya akan membalas ke ${email} secepatnya.`);
                contactForm.reset();
            } else {
                alert('Harap lengkapi semua bidang.');
            }
        });
    }

    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            header.style.background = 'rgba(10, 15, 13, 0.95)';
            header.style.backdropFilter = 'blur(16px)';
        } else {
            header.style.background = 'rgba(10, 15, 13, 0.9)';
            header.style.backdropFilter = 'blur(12px)';
        }
    });

    const currentYearElement = document.querySelector('footer p');
    if(currentYearElement) {
        currentYearElement.innerHTML = currentYearElement.innerHTML.replace('2026', new Date().getFullYear());
    }
})();