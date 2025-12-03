document.addEventListener("DOMContentLoaded", () => {
    // Fade-in de la página
    document.body.classList.add("fade-in");

    const links = document.querySelectorAll('a[href^="./"], a[href^="index"], a[href^="catalogo"], a[href^="contacto"], a[href^="nosotros"]');
    links.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const href = this.getAttribute("href");
            document.body.classList.remove("fade-in");
            document.body.classList.add("fade-out");
            setTimeout(() => {
                window.location.href = href;
            }, 500);
        });
    });
});
