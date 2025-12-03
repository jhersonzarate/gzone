//Menu Hamburguesa
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('.nav');

    toggle.addEventListener('click', () => {
        nav.classList.toggle('show');
    });
});

//Carrusel
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.getElementById('carousel');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.nav-dot');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progress = document.getElementById('progress');
    const heroCarousel = document.querySelector('.hero-carousel');

    let currentSlide = 0;
    let autoSlideTimer;
    let isTransitioning = false;
    const intervalTime = 15000; // tiempo entre slides (ms)
    const transitionTime = 800; // duración de la transición (ms)

    // Inicializar
    updateCarousel(true);
    startAutoSlide();

    // Eventos
    prevBtn.addEventListener('click', () => changeSlide(-1));
    nextBtn.addEventListener('click', () => changeSlide(1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));

    heroCarousel.addEventListener('mouseenter', stopAutoSlide);
    heroCarousel.addEventListener('mouseleave', startAutoSlide);

    function startAutoSlide() {
        resetProgress();
        autoSlideTimer = setInterval(() => changeSlide(1), intervalTime);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideTimer);
        resetProgress(true);
    }

    function resetProgress(stop = false) {
        progress.style.transition = "none";
        progress.style.width = stop ? "0%" : "100%";
        if (!stop) {
            requestAnimationFrame(() => {
                progress.style.transition = `width ${intervalTime}ms linear`;
                progress.style.width = "100%";
            });
    }
    }

    function changeSlide(direction) {
        if (isTransitioning)
            return;
        isTransitioning = true;

        currentSlide = (currentSlide + direction + slides.length) % slides.length;
        updateCarousel();
    }

    function goToSlide(index) {
        if (isTransitioning || currentSlide === index)
            return;
        isTransitioning = true;

        currentSlide = index;
        updateCarousel();
    }

    function updateCarousel(initial = false) {
        carousel.style.transform = `translateX(-${currentSlide * 100}%)`;

        dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));

        animateCurrentSlide();

        setTimeout(() => {
            isTransitioning = false;
        }, transitionTime);

        if (!initial) {
            stopAutoSlide();
            startAutoSlide();
    }
    }

    function animateCurrentSlide() {
        const current = slides[currentSlide];
        const text = current.querySelector(".text-content");
        const image = current.querySelector(".image-content img");

        if (!text || !image)
            return;

        // reset
        text.style.opacity = "0";
        text.style.transform = "translateY(50px)";
        image.style.opacity = "0";
        image.style.transform = "scale(0.9)";

        // animate
        requestAnimationFrame(() => {
            setTimeout(() => {
                text.style.transition = "all 0.6s ease";
                image.style.transition = "all 0.8s ease";

                text.style.opacity = "1";
                text.style.transform = "translateY(0)";
                image.style.opacity = "1";
                image.style.transform = "scale(1)";
            }, 50);
        });
    }
});
