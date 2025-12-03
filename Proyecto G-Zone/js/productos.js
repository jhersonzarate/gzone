// ================================================
// Clase GestorProductos
// Responsabilidad:
//  - Proveer la lista de juegos/productos disponibles en la tienda.
//  - Ofrecer métodos para filtrar y buscar productos según distintos
//    criterios (categoría, precio, calificación, etc.).
// Relación con el sistema:
//  - Es reutilizada tanto en la página de inicio como en el catálogo y
//    la zona de usuario para mostrar juegos consistentes.
// Nota para sustentación:
//  En la exposición se puede mencionar que esta clase actúa como una
//  especie de "capa de datos" para los productos dentro del frontend.
// ================================================

class GestorProductos {
    constructor(gridId, modalId) {
        this.grid = document.getElementById(gridId);
        this.modal = document.getElementById(modalId);
        this.currentGame = null;
        this.bindModalEvents();
    }

    // ---------- Tarjetas de productos ----------
    renderProducts(products) {
        if (!this.grid) return;

        if (products.length === 0) {
            this.grid.innerHTML = `
                <div class="no-products">
                    <i class="fas fa-search" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                    <h3>No se encontraron productos</h3>
                    <p>Intenta ajustar los filtros de búsqueda</p>
                </div>
            `;
            return;
        }

        this.grid.innerHTML = products.map(game => this.createCard(game)).join('');
        this.animateCards();
        this.bindCardEvents(products);
    }

    createCard(game) {
        const discountBadge = game.isOffer ? `<div class="discount-badge">-${game.discount}%</div>` : "";
        // Mostrar "En Propiedad" solo si el usuario está autenticado y el juego pertenece a su biblioteca
        const isLogged = (typeof authSystem !== "undefined") && authSystem.isAuthenticated();
        const ownedBadge = (isLogged && cart.isGameOwned(game.id)) ? `<div class="owned-badge">En Propiedad</div>` : "";

        return `
        <div class="product-card" data-id="${game.id}">
            <div class="product-img">
                <img src="${game.image}" alt="${game.name}" loading="lazy">
            </div>
            ${discountBadge}
            ${ownedBadge}
            <div class="card-overlay">
                <h3 class="product-title">${game.name}</h3>
                <p class="product-price">${appConfig.currency}${game.price.toFixed(2)}</p>
            </div>
        </div>`;
    }

    animateCards() {
        const cards = this.grid.querySelectorAll('.product-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    bindCardEvents(products) {
        const cards = this.grid.querySelectorAll('.product-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const gameId = parseInt(card.dataset.id);
                const game = products.find(g => g.id === gameId);
                if (!game) return;
                this.openModal(game);
            });
        });
    }

    // ---------- Modal ----------
    bindModalEvents() {
        const closeBtn = document.getElementById('closeModalBtn');
        if (closeBtn) closeBtn.addEventListener('click', () => this.closeModal());

        const addToCartBtn = document.getElementById('modalAddToCartBtn');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                if (!this.currentGame || !window.cart) return;

                // Agregar al carrito
                cart.addItem(this.currentGame.id);

                // Cerrar el modal de producto después de añadir
                this.closeModal();
            });
        }

        window.addEventListener('click', e => {
            if (e.target === this.modal) this.closeModal();
        });
    }

    openModal(game) {
        if (!game || !this.modal) return;

        this.currentGame = game;

        document.getElementById("modalTitle").textContent = game.name;
        document.getElementById("modalImage").src = game.image;
        document.getElementById("modalCategory").textContent = game.category.toUpperCase();
        document.getElementById("modalDescription").textContent = game.description;

        // Plataformas
        const platformContainer = document.getElementById("modalPlatforms");
        platformContainer.innerHTML = "";
        game.platform.forEach(p => {
            const span = document.createElement("span");
            span.textContent = p.toUpperCase();
            platformContainer.appendChild(span);
        });

        // Rating
        const starsContainer = document.getElementById("modalRatingStars");
        const ratingValue = document.getElementById("modalRatingValue");
        starsContainer.innerHTML = this.generateStars(game.rating);
        ratingValue.textContent = `(${game.rating.toFixed(1)}/5)`;

        // Precios y descuento
        const modalPrice = document.getElementById("modalPrice");
        const originalPriceBlock = document.getElementById("modalOriginalPriceBlock");
        const modalOriginalPrice = document.getElementById("modalOriginalPrice");
        const discountBlock = document.getElementById("modalDiscountBlock");
        const modalDiscountBadge = document.getElementById("modalDiscountBadge");
        const modalSavings = document.getElementById("modalSavings");

        const price = game.price;
        modalPrice.textContent = `S/${price.toFixed(2)}`;

        if (game.isOffer && game.discount > 0 && game.originalPrice) {
            const savings = game.originalPrice - price;
            modalOriginalPrice.textContent = `S/${game.originalPrice.toFixed(2)}`;
            modalDiscountBadge.textContent = `-${game.discount}% OFF`;
            modalSavings.textContent = `Ahorras: S/${savings.toFixed(2)}`;

            originalPriceBlock.classList.remove("hidden");
            discountBlock.classList.remove("hidden");
        } else {
            originalPriceBlock.classList.add("hidden");
            discountBlock.classList.add("hidden");
        }

        this.modal.classList.remove("hidden");
    }

    closeModal() {
        if (this.modal) this.modal.classList.add("hidden");
    }

    generateStars(rating) {
        let fullStars = Math.floor(rating);
        const decimal = rating - fullStars;
        let hasHalfStar = false;

        if (decimal >= 0.40 && decimal < 0.70) hasHalfStar = true;
        else if (decimal >= 0.70) fullStars += 1;

        if (fullStars > 5) fullStars = 5;

        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        let stars = "";
        for (let i = 0; i < fullStars; i++) stars += `<i class="fas fa-star"></i>`;
        if (hasHalfStar) stars += `<i class="fas fa-star-half-alt"></i>`;
        for (let i = 0; i < emptyStars; i++) stars += `<i class="far fa-star"></i>`;
        return stars;
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    window.productManager = new GestorProductos('products-grid', 'productModal');
});
