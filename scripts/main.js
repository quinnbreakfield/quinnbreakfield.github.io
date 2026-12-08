const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const link = document.querySelector(`nav a[href="#${entry.target.id}"]`);
        if (!link) return;
        document.querySelector('nav a[aria-current]')?.removeAttribute('aria-current');
        link.setAttribute('aria-current', 'location');
    });
}, { rootMargin: '-55% 0px -45% 0px' });

sections.forEach((section) => observer.observe(section));
