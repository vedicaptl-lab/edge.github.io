document.addEventListener('DOMContentLoaded', () => {
    // Select all elements to be animated on scroll
    const hiddenElements = document.querySelectorAll('.hidden');

    // Create an intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // If element is intersecting (visible on screen), add the 'show' class to animate it
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.1 // Wait until at least 10% of the element is visible
    });

    // Observe each element
    hiddenElements.forEach((el) => observer.observe(el));

    // Vanilla JS 3D Tilt Effect
    const tiltElements = document.querySelectorAll('.tilt');

    tiltElements.forEach(tiltEl => {
        tiltEl.addEventListener('mousemove', (e) => {
            const rect = tiltEl.getBoundingClientRect();
            const x = e.clientX - rect.left; // mouse x relative to box
            const y = e.clientY - rect.top; // mouse y relative to box
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation max 15 degrees.
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;
            
            tiltEl.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        tiltEl.addEventListener('mouseleave', () => {
            tiltEl.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            tiltEl.style.transition = 'transform 0.5s ease-out';
        });

        tiltEl.addEventListener('mouseenter', () => {
            tiltEl.style.transition = 'none'; // reset transition for smooth tracking
        });
    });
});
