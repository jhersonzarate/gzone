// ================================================
// Clase PaginaCatalogo
// Responsabilidad:
//  - Controlar el comportamiento de la página de catálogo.
//  - Conectar los filtros (categoría, precio, búsqueda, etc.) con la
//    lista de productos que provee GestorProductos.
// Relación con el sistema:
//  - Trabaja junto con el carrito y la autenticación para permitir
//    añadir juegos al carrito solo cuando corresponde.
// Nota para sustentación:
//  En la exposición se puede explicar que esta clase representa la lógica
//  específica de esta vista (catálogo) y no mezcla responsabilidades de
//  otras páginas.
// ================================================

class PaginaCatalogo {
    constructor() {
        this.currentGames = [...gamesDatabase]; // copia de la base de datos
        this.filters = {
            category: 'all',
            platform: 'all',
            price: 'all',
            search: ''
        };

        this.productManager = window.productManager || null; // instancia del GestorProductos

        this.init();
    }

    init() {
        this.loadFiltersFromURL();
        this.renderProducts();
        this.bindEvents();
    }

    // Cargar búsqueda desde URL si existe
    loadFiltersFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        const search = urlParams.get('search');
        if (search) {
            this.filters.search = search;
            const searchInput = document.getElementById('search-input');
            if (searchInput) searchInput.value = search;
        }
    }

    // Renderizado principal de productos según filtros
    renderProducts() {
        this.applyFilters();
        if (this.productManager) {
            this.productManager.renderProducts(this.currentGames);
        }
    }

    // Aplicar filtros de categoría, plataforma, precio y búsqueda
    applyFilters() {
        this.currentGames = gamesDatabase.filter(game => {
            if (this.filters.category !== 'all' && game.category !== this.filters.category) return false;
            if (this.filters.platform !== 'all' && !game.platform.includes(this.filters.platform)) return false;

            const price = game.price;
            if (this.filters.price !== 'all') {
                switch (this.filters.price) {
                    case '0-20': if (price > 20) return false; break;
                    case '20-40': if (price <= 20 || price > 40) return false; break;
                    case '40-60': if (price <= 40 || price > 60) return false; break;
                    case '60+': if (price <= 60) return false; break;
                }
            }

            if (this.filters.search) {
                const searchTerm = this.filters.search.toLowerCase();
                const gameText = `${game.name} ${game.description} ${game.category}`.toLowerCase();
                if (!gameText.includes(searchTerm)) return false;
            }

            // Filtro de ofertas especiales
            const selectedOffer = document.querySelector('.filter-offer:checked');
            if (selectedOffer && selectedOffer.value !== 'none') {
                if (selectedOffer.value === 'any' && !game.isOffer) return false;
                if (selectedOffer.value === '15' && (!game.isOffer || game.discount < 15)) return false;
                if (selectedOffer.value === '10' && (!game.isOffer || game.discount < 10)) return false;
            }

            // Filtro de valoración mínima
            const selectedRating = document.querySelector('.filter-rating:checked');
            if (selectedRating && selectedRating.value) {
                const minRating = parseFloat(selectedRating.value);
                if (!isNaN(minRating) && game.rating < minRating) return false;
            }

            return true;
        });
    }

    // Eventos de filtros y búsqueda
    // Eventos de filtros y búsqueda
    bindEvents() {
        const categoryFilter = document.getElementById('category-filter');
        const platformFilter = document.getElementById('platform-filter');
        const priceFilter = document.getElementById('price-filter');

        // === Compatibilidad con selects originales ===
        if (categoryFilter) categoryFilter.addEventListener('change', e => {
            this.filters.category = e.target.value;
            this.renderProducts();
        });

        if (platformFilter) platformFilter.addEventListener('change', e => {
            this.filters.platform = e.target.value;
            this.renderProducts();
        });

        if (priceFilter) priceFilter.addEventListener('change', e => {
            this.filters.price = e.target.value;
            this.renderProducts();
        });

        // === Sincronización con el nuevo sidebar de filtros ===
        const genreCheckboxes = document.querySelectorAll('.filter-genre');
        const platformCheckboxes = document.querySelectorAll('.filter-platform');
        const priceRange = document.getElementById('price-range');
        const offerRadios = document.querySelectorAll('.filter-offer');
        const ratingRadios = document.querySelectorAll('.filter-rating');
        const clearBtn = document.getElementById('clear-filters-btn');

        // Géneros: tomamos el último género marcado (o 'all' si ninguno)
        if (genreCheckboxes.length && categoryFilter) {
            genreCheckboxes.forEach(cb => {
                cb.addEventListener('change', () => {
                    const checked = Array.from(genreCheckboxes).filter(x => x.checked);
                    if (checked.length === 0) {
                        categoryFilter.value = 'all';
                    } else {
                        categoryFilter.value = checked[checked.length - 1].value;
                    }
                    // Dispara el cambio manualmente
                    categoryFilter.dispatchEvent(new Event('change'));
                });
            });
        }

        // Plataformas: similar, tomamos la última marcada y mapeamos PS / Nintendo
        if (platformCheckboxes.length && platformFilter) {
            platformCheckboxes.forEach(cb => {
                cb.addEventListener('change', () => {
                    const checked = Array.from(platformCheckboxes).filter(x => x.checked);
                    if (checked.length === 0) {
                        platformFilter.value = 'all';
                    } else {
                        let val = checked[checked.length - 1].value;
                        // Aseguramos compatibilidad con base de datos
                        if (val === 'ps') val = 'ps'; // coincide con plataforma 'ps' si existiera
                        if (val === 'nintendo') val = 'nintendo';
                        platformFilter.value = val;
                    }
                    platformFilter.dispatchEvent(new Event('change'));
                });
            });
        }

        // Rango de precio: convertimos el slider a uno de los tramos usados por el select
        if (priceRange && priceFilter) {
            priceRange.addEventListener('input', e => {
                const val = parseInt(e.target.value, 10);
                let range = 'all';
                // Tramos aproximados según el slider
                if (val <= 200) {
                    range = '0-20';
                } else if (val <= 400) {
                    range = '20-40';
                } else if (val <= 700) {
                    range = '40-60';
                } else {
                    // En el tramo más alto volvemos a "todos los precios"
                    range = 'all';
                }
                priceFilter.value = range;
                priceFilter.dispatchEvent(new Event('change'));
            });
        }

        // Filtros de oferta y valoración mínima: se aplican directamente sobre this.currentGames
        // extendiendo la lógica al final de applyFilters
        if (offerRadios.length) {
            offerRadios.forEach(r => {
                r.addEventListener('change', () => {
                    this.renderProducts();
                });
            });
        }

        if (ratingRadios.length) {
            ratingRadios.forEach(r => {
                r.addEventListener('change', () => {
                    this.renderProducts();
                });
            });
        }

        // Botón para limpiar filtros
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                // Checkboxes
                genreCheckboxes.forEach(cb => cb.checked = false);
                platformCheckboxes.forEach(cb => cb.checked = false);

                // Radios
                if (offerRadios.length) {
                    offerRadios.forEach(r => r.checked = false);
                    const none = document.querySelector('.filter-offer[value="none"]');
                    if (none) none.checked = true;
                }
                if (ratingRadios.length) {
                    ratingRadios.forEach(r => r.checked = false);
                }

                // Slider
                if (priceRange) priceRange.value = 1000;

                // Selects originales
                if (categoryFilter) {
                    categoryFilter.value = 'all';
                    categoryFilter.dispatchEvent(new Event('change'));
                }
                if (platformFilter) {
                    platformFilter.value = 'all';
                    platformFilter.dispatchEvent(new Event('change'));
                }
                if (priceFilter) {
                    priceFilter.value = 'all';
                    priceFilter.dispatchEvent(new Event('change'));
                }

                // Búsqueda
                const searchInput = document.getElementById('search-input');
                if (searchInput) {
                    searchInput.value = '';
                    this.filters.search = '';
                }

                this.renderProducts();
            });
        }

        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');

        if (searchInput && searchBtn) {
            searchBtn.addEventListener('click', () => this.performSearch());
            searchInput.addEventListener('keypress', e => {
                if (e.key === 'Enter') this.performSearch();
            });
        }
    }

    // Realizar búsqueda manual
    // Realizar búsqueda manual
    performSearch() {
        const searchInput = document.getElementById('search-input');
        this.filters.search = searchInput.value.trim();
        this.renderProducts();
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    window.catalogPage = new PaginaCatalogo();
});


document.addEventListener("DOMContentLoaded", () => {
    // Aplica fade-in al cargar la página
    document.body.classList.add("fade-in");

    // Selecciona todos los enlaces internos del sitio
    const links = document.querySelectorAll('a[href^="./"], a[href^="index"], a[href^="catalogo"], a[href^="contacto"], a[href^="nosotros"]');

    links.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const href = this.getAttribute("href");

            // Aplica fade-out
            document.body.classList.remove("fade-in");
            document.body.classList.add("fade-out");

            // Espera el tiempo de la transición antes de redirigir
            setTimeout(() => {
                window.location.href = href;
            }, 500); // debe coincidir con tu transition en CSS
        });
    });
});