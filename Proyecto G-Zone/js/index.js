// ================================================
// Clase PaginaInicio
// Responsabilidad:
//  - Controlar la lógica específica de la página principal (ofertas,
//    recomendados, carrusel, etc.).
//  - Coordinar con GestorProductos para obtener los juegos que se van a
//    mostrar en cada sección.
// Relación con el sistema:
//  - Se apoya en el carrito y en la autenticación para ofrecer
//    comportamientos coherentes (por ejemplo, redirigir al login si el
//    usuario intenta comprar sin estar autenticado).
// Nota para sustentación:
//  En la exposición se puede resaltar que cada página importante tiene su
//  propio controlador, manteniendo el código modular.
// ================================================

// index.js
document.addEventListener('DOMContentLoaded', () => {

// -------------------- Inicialización PaginaInicio --------------------
    class PaginaInicio {
        constructor() {
            this.init();
        }

        init() {
            this.loadOffers();
            this.loadCategoryGames();
            this.loadFeatured();
            this.loadRecommended();
            this.bindEvents();
            this.bindDiscoverTags();
        }

        loadOffers() {
            const offersGrid = document.getElementById('offers-grid');
            if (!offersGrid || !window.productManager) return;

            const offers = gamesDatabase.filter(game => game.isOffer).slice(0, 3);

            const originalGrid = window.productManager.grid;
            window.productManager.grid = offersGrid;
            window.productManager.renderProducts(offers);
            window.productManager.grid = originalGrid;
        }

        loadCategoryGames() {
    const categories = ['rpg', 'accion', 'rol', 'estrategia']; // las categorías que quieras
    categories.forEach(cat => {
        const carousel = document.getElementById(`${cat}-carousel`);
        if (!carousel || !window.productManager) return;

        const games = gamesDatabase.filter(game => game.category.toLowerCase() === cat);
        const originalGrid = window.productManager.grid;
        window.productManager.grid = carousel;
        window.productManager.renderProducts(games);
        window.productManager.grid = originalGrid;

        // Inicializar botones de carrusel
        const leftBtn = document.querySelector(`.carousel-btn.left[data-target="${cat}-carousel"]`);
        const rightBtn = document.querySelector(`.carousel-btn.right[data-target="${cat}-carousel"]`);

        leftBtn.addEventListener('click', () => carousel.scrollBy({ left: -300, behavior: 'smooth' }));
        rightBtn.addEventListener('click', () => carousel.scrollBy({ left: 300, behavior: 'smooth' }));
    });
}



        loadFeatured() {
            const featuredMain = document.getElementById('featured-main-game');
            const featuredList = document.getElementById('featured-list');
            if (!featuredMain || !featuredList || !window.productManager) return;

            // Elegimos el juego destacado: mayor rating o con oferta
            const sortedByRating = [...gamesDatabase].sort((a, b) => b.rating - a.rating);
            const mainGame = sortedByRating[0];

            if (!mainGame) return;

            // Render principal
            featuredMain.innerHTML = `
                <div class="featured-main-inner">
                    <div class="featured-main-info">
                        <h3>${mainGame.name}</h3>
                        <p>${mainGame.description}</p>
                        <div class="featured-price-row">
                            ${mainGame.discount > 0 ? `<span class="featured-discount">-${mainGame.discount}%</span>` : ""}
                            <span class="featured-price-current">S/ ${mainGame.price.toFixed(2)}</span>
                            ${mainGame.originalPrice > mainGame.price ? `<span class="featured-price-original">S/ ${mainGame.originalPrice.toFixed(2)}</span>` : ""}
                        </div>
                    </div>
                    <div class="featured-main-image">
                        <img src="${mainGame.image}" alt="${mainGame.name}">
                    </div>
                </div>
            `;

            // Render lista lateral con otros destacados
            const sideGames = sortedByRating.slice(1, 5);
            featuredList.innerHTML = sideGames.map(game => `
                <li class="featured-list-item">
                    <span>${game.name}</span>
                    <span class="featured-mini-price">S/ ${game.price.toFixed(2)}</span>
                </li>
            `).join("");
        }

        
        loadRecommended() {
            const recommendedGrid = document.getElementById('recommended-grid');
            if (!recommendedGrid || !window.productManager) return;

            // Filtramos por estrellas (rating alto) y mostramos solo 4 juegos
            const topGames = [...gamesDatabase]
                .filter(game => game.rating >= 4.5)
                .sort((a, b) => b.rating - a.rating)
                .slice(0, 4);

            recommendedGrid.innerHTML = topGames.map(game => `
                <article class="recommended-card">
                    <div class="recommended-card-header">
                        <img src="${game.image}" alt="${game.name}">
                        <div class="recommended-info">
                            <h3>${game.name}</h3>
                            <div class="recommended-meta">
                                <span>${game.category.toUpperCase()}</span> · 
                                <span>${game.rating.toFixed(1)}★</span>
                            </div>
                            <div class="recommended-price-row">
                                ${game.discount > 0 ? `<span class="recommended-discount">-${game.discount}%</span>` : ""}
                                <span class="recommended-price">S/ ${game.price.toFixed(2)}</span>
                                ${game.originalPrice > game.price ? `<span class="recommended-original">S/ ${game.originalPrice.toFixed(2)}</span>` : ""}
                            </div>
                        </div>
                    </div>
                </article>
            `).join("");
        }


        bindDiscoverTags() {
            const tagButtons = document.querySelectorAll('.discover-tag[data-tag]');
            if (!tagButtons.length) return;

            tagButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const tag = btn.getAttribute('data-tag');
                    if (tag) {
                        window.location.href = `catalogo.html?category=${encodeURIComponent(tag)}`;
                    }
                });
            });
        }

        initCarousel(carousel) {
            const leftBtn = document.querySelector('.carousel-btn.left');
            const rightBtn = document.querySelector('.carousel-btn.right');

            leftBtn.addEventListener('click', () => {
                carousel.scrollBy({ left: -300, behavior: 'smooth' });
            });

            rightBtn.addEventListener('click', () => {
                carousel.scrollBy({ left: 300, behavior: 'smooth' });
            });
        }

        addToCart(gameId) {
            if (cart.isGameOwned(gameId)) {
                cart.showNotification('Este juego ya está en tu biblioteca', 'info');
                return;
            }
            cart.addItem(gameId);
            this.loadOffers(); // Recargar ofertas
        }

        bindEvents() {
            // Búsqueda
            const searchInput = document.getElementById('search-input');
            const searchBtn = document.getElementById('search-btn');

            if (searchInput && searchBtn) {
                searchBtn.addEventListener('click', () => this.performSearch());
                searchInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.performSearch();
                });
            }

            // Fade-in / Fade-out entre páginas
            const links = document.querySelectorAll('a[href^="./"], a[href^="index"], a[href^="catalogo"], a[href^="contacto"], a[href^="nosotros"]');
            links.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const href = this.getAttribute('href');
                    document.body.classList.remove('fade-in');
                    document.body.classList.add('fade-out');
                    setTimeout(() => window.location.href = href, 500);
                });
            });
        }

        performSearch() {
            const searchInput = document.getElementById('search-input');
            const query = searchInput.value.trim();
            if (query) window.location.href = `catalogo.html?search=${encodeURIComponent(query)}`;
        }
    }

    // -------------------- Inicialización GestorProductos --------------------
    if (!window.productManager) {
        window.productManager = new GestorProductos('products-grid', 'productModal');
    }

    // -------------------- Inicialización PaginaInicio --------------------
    window.homePage = new PaginaInicio();

    // -------------------- Actualizar ofertas después de checkout --------------------
    if (window.cart) {
        const originalCheckout = cart.checkout.bind(cart);
        cart.checkout = function () {
            originalCheckout();
            setTimeout(() => {
                if (window.homePage) window.homePage.loadOffers();
            }, 2100);
        };
    }

    // -------------------- Aplicar fade-in al cargar la página --------------------
    document.body.classList.add("fade-in");
});
