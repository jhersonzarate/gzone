// ================================================
// Clase PaginaUsuario
// Responsabilidad:
//  - Mostrar el panel personal del usuario: estadísticas, biblioteca y
//    listado de compras realizadas.
//  - Leer la información desde DatosUsuario y representarla en la interfaz.
// Relación con el sistema:
//  - Depende de que el usuario esté autenticado mediante
//    SistemaAutenticacion.
// Nota para sustentación:
//  Es una buena sección para explicar cómo se personaliza la experiencia
//  de cada usuario en función de los datos que se han ido guardando.
// ================================================

// JavaScript para la página de usuario (usuario.html)
class PaginaUsuario {
    constructor() {
        this.sortBy = 'recent';
        this.viewMode = 'grid';
        this.init();
    }

    init() {
        this.updateUserStats();
        this.updateUserLibrary();
        this.loadRecommendations();
        this.bindEvents();
        this.bindChangePasswordForm();
    }


    // Vincular formulario de cambio de contraseña
    bindChangePasswordForm() {
        const form = document.getElementById('change-password-form');
        if (!form) return;

        form.addEventListener('submit', (e) => this.handleChangePassword(e));
    }

    // Manejar cambio de contraseña
    handleChangePassword(e) {
        e.preventDefault();
        if (!window.authSystem) return;

        const form = e.target;
        const current = form.currentPassword.value;
        const next = form.newPassword.value;
        const confirm = form.confirmNewPassword.value;

        if (!current || !next || !confirm) {
            alert('Por favor, completa todos los campos.');
            return;
        }

        if (next !== confirm) {
            alert('La nueva contraseña y la confirmación no coinciden.');
            return;
        }

        try {
            authSystem.changePassword(current, next);
            alert('Contraseña actualizada correctamente.');
            form.reset();
        } catch (err) {
            alert(err.message || 'No se pudo cambiar la contraseña.');
        }
    }

    // Actualizar estadísticas del usuario
    updateUserStats() {
        const ownedGames = cart.ownedGames || [];
        const ownedGamesData = ownedGames.map(gameId => 
            gamesDatabase.find(game => game.id === gameId)
        ).filter(game => game !== undefined);

        // Total de juegos
        document.getElementById('total-games').textContent = ownedGamesData.length;

        // Total gastado
        const totalSpent = ownedGamesData.reduce((sum, game) => sum + game.price, 0);
        document.getElementById('total-spent').textContent = `S/${totalSpent.toFixed(2)}`;

        // Rating promedio
        const avgRating = ownedGamesData.length > 0 
            ? ownedGamesData.reduce((sum, game) => sum + game.rating, 0) / ownedGamesData.length 
            : 0;
        document.getElementById('avg-rating').textContent = avgRating.toFixed(1);

        // Logros (simulado)
        const achievements = ownedGamesData.length * 3; // 3 logros por juego
        document.getElementById('achievements').textContent = achievements;
    }

    // Actualizar biblioteca de usuario
    updateUserLibrary() {
        const userGamesContainer = document.getElementById('user-games');
        if (!userGamesContainer) return;

        const ownedGames = cart.ownedGames || [];
        
        if (ownedGames.length === 0) {
            userGamesContainer.innerHTML = `
                <div class="empty-library">
                    <i class="fas fa-gamepad" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                    <h3>Tu biblioteca está vacía</h3>
                    <p>Compra algunos juegos para comenzar tu colección</p>
                    <a href="catalogo.html" class="cta-button">Explorar Catálogo</a>
                </div>
            `;
            return;
        }

        let ownedGamesData = ownedGames.map(gameId => 
            gamesDatabase.find(game => game.id === gameId)
        ).filter(game => game !== undefined);

        // Aplicar ordenamiento
        ownedGamesData = this.sortGames(ownedGamesData);

        userGamesContainer.innerHTML = ownedGamesData.map(game => {
            const platforms = game.platform.map(p => `<span class="platform-tag">${p}</span>`).join('');
            const stars = this.generateStars(game.rating);

            return `
                <div class="owned-game ${this.viewMode === 'list' ? 'list-view' : ''}">
                    <div class="product-image">
                        <img src="${game.image}" alt="${game.name}" loading="lazy">
                        <div class="owned-badge">En Propiedad</div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${game.name}</h3>
                        <div class="product-category">${game.category}</div>
                        <div class="product-platforms">${platforms}</div>
                        <p class="product-description">${game.description}</p>
                        <div class="product-rating">
                            <div class="stars">${stars}</div>
                            <span class="rating-value">${game.rating}/5</span>
                        </div>
                        <div class="game-actions">
                            <button class="play-btn" onclick="userPage.playGame(${game.id})">
                                <i class="fas fa-play"></i>
                                Jugar
                            </button>
                            <button class="info-btn" onclick="userPage.showGameInfo(${game.id})">
                                <i class="fas fa-info-circle"></i>
                                Info
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Ordenar juegos
    sortGames(games) {
        switch (this.sortBy) {
            case 'alphabetical':
                return games.sort((a, b) => a.name.localeCompare(b.name));
            case 'rating':
                return games.sort((a, b) => b.rating - a.rating);
            case 'price':
                return games.sort((a, b) => b.price - a.price);
            case 'recent':
            default:
                return games.reverse(); // Más recientes primero
        }
    }

    // Cargar recomendaciones
    loadRecommendations() {
        const recommendationsGrid = document.getElementById('recommendations-grid');
        if (!recommendationsGrid) return;

        const ownedGames = cart.ownedGames || [];
        
        // Si no tiene juegos, mostrar juegos populares
        if (ownedGames.length === 0) {
            const popularGames = gamesDatabase
                .filter(game => !ownedGames.includes(game.id))
                .sort((a, b) => b.rating - a.rating)
                .slice(0, 4);
            
            this.renderRecommendations(popularGames);
            return;
        }

        // Obtener categorías de juegos que posee
        const ownedCategories = ownedGames.map(gameId => {
            const game = gamesDatabase.find(g => g.id === gameId);
            return game ? game.category : null;
        }).filter(cat => cat !== null);

        // Recomendar juegos de categorías similares que no posee
        const recommendations = gamesDatabase
            .filter(game => 
                !ownedGames.includes(game.id) && 
                ownedCategories.includes(game.category)
            )
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 4);

        this.renderRecommendations(recommendations);
    }

    // Renderizar recomendaciones
    renderRecommendations(games) {
        const recommendationsGrid = document.getElementById('recommendations-grid');
        
        recommendationsGrid.innerHTML = games.map(game => {
            const platforms = game.platform.map(p => `<span class="platform-tag">${p}</span>`).join('');
            const stars = this.generateStars(game.rating);
            const discountBadge = game.isOffer ? `<div class="discount-badge">-${game.discount}%</div>` : '';
            const originalPrice = game.isOffer ? `<span class="price-original">S/${game.originalPrice.toFixed(2)}</span>` : '';

            return `
                <div class="product-card recommendation-card">
                    <div class="product-image">
                        <img src="${game.image}" alt="${game.name}" loading="lazy">
                        ${discountBadge}
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${game.name}</h3>
                        <div class="product-category">${game.category}</div>
                        <div class="product-platforms">${platforms}</div>
                        <div class="product-rating">
                            <div class="stars">${stars}</div>
                            <span class="rating-value">${game.rating}/5</span>
                        </div>
                        <div class="product-price">
                            <span class="price-current">S/${game.price.toFixed(2)}</span>
                            ${originalPrice}
                        </div>
                        <button class="add-to-cart" onclick="userPage.addToCart(${game.id})">
                            <i class="fas fa-shopping-cart"></i>
                            Agregar al Carrito
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Generar estrellas de rating
    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }

    // Agregar al carrito desde recomendaciones
    addToCart(gameId) {
        cart.addItem(gameId);
        this.loadRecommendations(); // Actualizar recomendaciones
    }

    // Simular jugar juego
    playGame(gameId) {
        const game = gamesDatabase.find(g => g.id === gameId);
        if (game) {
            this.showNotification(`Iniciando ${game.name}...`, 'info');
            // Aquí se podría integrar con una plataforma de juegos
        }
    }

    // Mostrar información del juego
    showGameInfo(gameId) {
        const game = gamesDatabase.find(g => g.id === gameId);
        if (game) {
            // Crear modal con información del juego
            const modal = document.createElement('div');
            modal.className = 'game-info-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h2>${game.name}</h2>
                        <button class="close-modal">&times;</button>
                    </div>
                    <div class="modal-body">
                        <img src="${game.image}" alt="${game.name}" style="width: 100%; max-width: 300px; border-radius: 8px;">
                        <p><strong>Categoría:</strong> ${game.category}</p>
                        <p><strong>Plataformas:</strong> ${game.platform.join(', ')}</p>
                        <p><strong>Rating:</strong> ${game.rating}/5</p>
                        <p><strong>Descripción:</strong> ${game.description}</p>
                        <p><strong>Precio pagado:</strong> S/${game.price.toFixed(2)}</p>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            // Cerrar modal
            modal.querySelector('.close-modal').addEventListener('click', () => {
                modal.remove();
            });

            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.remove();
                }
            });
        }
    }

    // Mostrar notificación
    showNotification(message, type = 'info') {
        if (cart && cart.showNotification) {
            cart.showNotification(message, type);
        }
    }

    // Vincular eventos
    bindEvents() {
        // Ordenamiento
        const sortLibrary = document.getElementById('sort-library');
        if (sortLibrary) {
            sortLibrary.addEventListener('change', (e) => {
                this.sortBy = e.target.value;
                this.updateUserLibrary();
            });
        }

        // Vista
        const gridView = document.getElementById('grid-view');
        const listView = document.getElementById('list-view');

        if (gridView && listView) {
            gridView.addEventListener('click', () => {
                this.viewMode = 'grid';
                gridView.classList.add('active');
                listView.classList.remove('active');
                this.updateUserLibrary();
            });

            listView.addEventListener('click', () => {
                this.viewMode = 'list';
                listView.classList.add('active');
                gridView.classList.remove('active');
                this.updateUserLibrary();
            });
        }

        // Búsqueda
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');

        if (searchInput && searchBtn) {
            searchBtn.addEventListener('click', () => this.performSearch());
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch();
                }
            });
        }
    }

    // Realizar búsqueda
    performSearch() {
        const searchInput = document.getElementById('search-input');
        const query = searchInput.value.trim();
        
        if (query) {
            // Redirigir al catálogo con parámetro de búsqueda
            window.location.href = `catalogo.html?search=${encodeURIComponent(query)}`;
        }
    }

    // Actualizar página después de compra
    updateAfterPurchase() {
        this.updateUserStats();
        this.updateUserLibrary();
        this.loadRecommendations();
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {

    // Proteger la página: requiere login
    if (typeof authSystem !== 'undefined') {
        const ok = authSystem.requireAuth('usuario.html');
        if (!ok) return;
    }

    window.userPage = new PaginaUsuario();
    
    // Conectar con el carrito para actualizar después de compra
    if (window.cart) {
        const originalCheckout = cart.checkout.bind(cart);
        cart.checkout = function() {
            originalCheckout();
            setTimeout(() => {
                if (window.userPage) {
                    window.userPage.updateAfterPurchase();
                }
            }, 2100);
        };
    }
});

/* ---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.querySelector('.nav');

  toggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });
});



document.addEventListener("DOMContentLoaded", () => {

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