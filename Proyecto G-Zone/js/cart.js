// ================================================
// Clase CarritoCompras
// Responsabilidad:
//  - Administrar los productos añadidos al carrito.
//  - Calcular subtotales, impuestos y total de la compra.
//  - Guardar el carrito en localStorage para que sea persistente.
// Relación con el sistema:
//  - Se comunica con DatosUsuario para actualizar la biblioteca del usuario
//    cuando se finaliza una compra.
// Nota para sustentación:
//  Aquí se puede mencionar que encapsulamos toda la lógica del carrito en
//  una clase, lo que facilita su mantenimiento y futuras mejoras.
// ================================================

// Gestión del carrito de compras
class CarritoCompras {
    constructor() {
        this.items = this.loadCart();
        this.ownedGames = this.loadOwnedGames();
        this.updateCartDisplay();
        this.updateUserLibrary();
        this.bindEvents();
    }

    // Cargar carrito desde localStorage
    loadCart() {
        const savedCart = localStorage.getItem('gamestore_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    // Cargar juegos en propiedad desde localStorage
    loadOwnedGames() {
        const savedOwned = localStorage.getItem('gamestore_owned');
        return savedOwned ? JSON.parse(savedOwned) : [];
    }

    // Guardar carrito en localStorage
    saveCart() {
        localStorage.setItem('gamestore_cart', JSON.stringify(this.items));
    }

    // Guardar juegos en propiedad en localStorage
    saveOwnedGames() {
        localStorage.setItem('gamestore_owned', JSON.stringify(this.ownedGames));
    }

    // Verificar si un juego está en propiedad
    isGameOwned(gameId) {
        return this.ownedGames.includes(gameId);
    }

    // Agregar producto al carrito
    
    // Verificar login antes de usar el carrito
    ensureAuthenticatedForCart() {
        if (typeof authSystem === 'undefined' || !authSystem.isAuthenticated) {
            return true;
        }

        if (authSystem.isAuthenticated()) {
            return true;
        }

        this.showNotification('Se necesita iniciar sesión para usar el carrito', 'warning');

        const currentPage = window.location.pathname.split('/').pop() || 'index.html';

        // Dar tiempo a que el usuario vea la notificación antes de redirigir
        setTimeout(() => {
            window.location.href = `login.html?redirect=${encodeURIComponent(currentPage)}`;
        }, 1500);

        return false;
    }

    addItem(gameId) {
        if (!this.ensureAuthenticatedForCart()) return;

        const game = gamesDatabase.find(g => g.id === gameId);
        if (!game) return;

        // Verificar si el juego ya está en propiedad
        if (this.isGameOwned(gameId)) {
            this.showNotification('Este juego ya está en tu biblioteca', 'info');
            return;
        }

        const existingItem = this.items.find(item => item.id === gameId);
        
        if (existingItem) {
            if (existingItem.quantity < appConfig.maxCartItems) {
                existingItem.quantity += 1;
            } else {
                this.showNotification('Cantidad máxima alcanzada', 'warning');
                return;
            }
        } else {
            this.items.push({
                id: gameId,
                name: game.name,
                price: game.price,
                image: game.image,
                quantity: 1
            });
        }

        this.saveCart();
        this.updateCartDisplay();
        this.showNotification('Producto agregado al carrito', 'success');
        this.animateCartIcon();
    }

    // Remover producto del carrito
    removeItem(gameId) {
        this.items = this.items.filter(item => item.id !== gameId);
        this.saveCart();
        this.updateCartDisplay();
        this.showNotification('Producto eliminado del carrito', 'info');
    }

    // Actualizar cantidad de un producto
    updateQuantity(gameId, newQuantity) {
        if (newQuantity <= 0) {
            this.removeItem(gameId);
            return;
        }

        if (newQuantity > appConfig.maxCartItems) {
            this.showNotification('Cantidad máxima alcanzada', 'warning');
            return;
        }

        const item = this.items.find(item => item.id === gameId);
        if (item) {
            item.quantity = newQuantity;
            this.saveCart();
            this.updateCartDisplay();
        }
    }

    // Vaciar carrito
    clearCart() {
        this.items = [];

try{
 const user=JSON.parse(localStorage.getItem('currentUser')||'null');
 if(user && user.email){
   DatosUsuario.addOrder(user.email,{date:new Date().toISOString(), items:this.items});
   this.items.forEach(id=>DatosUsuario.addToLibrary(user.email,id));
 }
}catch(e){}

        this.saveCart();
        this.updateCartDisplay();
        this.showNotification('Carrito vaciado', 'info');
    }

    // Calcular total del carrito
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Obtener cantidad total de items
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    // Actualizar visualización del carrito
    updateCartDisplay() {
        this.updateCartCount();
        this.updateCartItems();
        this.updateCartTotal();
    }

    // Actualizar contador del carrito
    updateCartCount() {
        const cartCount = document.getElementById('cart-count');
        const totalItems = this.getTotalItems();
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    // Actualizar items del carrito
    updateCartItems() {
        const cartItemsContainer = document.getElementById('cart-items');
        
        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                    <p>Tu carrito está vacío</p>
                    <p style="color: #666; font-size: 0.9rem;">Agrega algunos juegos para comenzar</p>
                </div>
            `;
            return;
        }

        cartItemsContainer.innerHTML = this.items.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${appConfig.currency}${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="remove-btn" onclick="cart.removeItem(${item.id})" style="margin-left: auto; background: #e17055; color: white; border: none; padding: 0.25rem 0.5rem; border-radius: 4px; cursor: pointer;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Actualizar total del carrito
    updateCartTotal() {
        const cartTotal = document.getElementById('cart-total');
        cartTotal.textContent = this.getTotal().toFixed(2);
    }

    // Mostrar/ocultar carrito
    toggleCart() {
        // Validar autenticación antes de abrir el carrito
        if (!this.ensureAuthenticatedForCart()) {
            return;
        }

        const cartModal = document.getElementById('cart-modal');
        const overlay = document.getElementById('overlay'); // overlay solo para carrito, no para pago
        
        cartModal.classList.toggle('active');
        overlay.classList.toggle('active');
        
        if (cartModal.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }

    // Cerrar carrito
    closeCart() {
        const cartModal = document.getElementById('cart-modal');
        const overlay = document.getElementById('overlay'); // overlay solo para carrito, no para pago
        
        cartModal.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Animar icono del carrito
    animateCartIcon() {
        const cartIcon = document.getElementById('cart-toggle');
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 200);
    }

    // Mostrar notificación
    showNotification(message, type = 'info') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${this.getNotificationIcon(type)}"></i>
            <span>${message}</span>
        `;

        // Estilos de la notificación
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '20px',
            background: this.getNotificationColor(type),
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
            zIndex: '10000',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease'
        });

        document.body.appendChild(notification);

        // Animar entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remover después de 3 segundos
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // Obtener icono de notificación
    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            warning: 'exclamation-triangle',
            error: 'times-circle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    // Obtener color de notificación
    getNotificationColor(type) {
        const colors = {
            success: '#00b894',
            warning: '#fdcb6e',
            error: '#e17055',
            info: '#6c5ce7'
        };
        return colors[type] || '#6c5ce7';
    }

    // Proceder al checkout (confirmado desde el modal de pago)
    checkout(paymentMethod = 'tarjeta') {
        if (!this.ensureAuthenticatedForCart()) return;

        if (this.items.length === 0) {
            this.showNotification('El carrito está vacío', 'warning');
            return;
        }

        const methodNameMap = {
            'tarjeta': 'tarjeta de crédito/débito',
            'yape': 'Yape',
            'plin': 'Plin',
            'paypal': 'PayPal'
        };
        const methodName = methodNameMap[paymentMethod] || 'método seleccionado';

        // Simular proceso de checkout
        this.showNotification(`Procesando pago con ${methodName}...`, 'info');

        setTimeout(() => {
            // Agregar juegos comprados a la biblioteca
            this.items.forEach(item => {
                if (!this.ownedGames.includes(item.id)) {
                    this.ownedGames.push(item.id);
                }
            });

            this.saveOwnedGames();
            this.updateUserLibrary();

            this.showNotification('¡Compra realizada con éxito!', 'success');
            this.clearCart();
            this.closeCart();

            // Actualizar los botones de productos
            if (window.gameStore) {
                window.gameStore.updateProductButtons();
            }
        }, 2000);
    }


// Actualizar biblioteca de usuario
    updateUserLibrary() {
        const userGamesContainer = document.getElementById('user-games');
        if (!userGamesContainer) return;

        if (this.ownedGames.length === 0) {
            userGamesContainer.innerHTML = `
                <div class="empty-library">
                    <i class="fas fa-gamepad" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                    <h3>Tu biblioteca está vacía</h3>
                    <p>Compra algunos juegos para comenzar tu colección</p>
                </div>
            `;
            return;
        }

        const ownedGamesData = this.ownedGames.map(gameId => 
            gamesDatabase.find(game => game.id === gameId)
        ).filter(game => game !== undefined);

        userGamesContainer.innerHTML = ownedGamesData.map(game => {
            const platforms = game.platform.map(p => `<span class="platform-tag">${p}</span>`).join('');
            const stars = this.generateStars(game.rating);

            return `
                <div class="owned-game">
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
                        <button class="add-to-cart" disabled>
                            <i class="fas fa-check"></i>
                            En Propiedad
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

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

    // Vincular eventos
    bindEvents() {
        // Toggle carrito
        document.getElementById('cart-toggle').addEventListener('click', () => {
            this.toggleCart();
        });

        // Cerrar carrito
        document.getElementById('close-cart').addEventListener('click', () => {
            this.closeCart();
        });

        // Overlay click
        document.getElementById('overlay').addEventListener('click', () => {
            this.closeCart();
        });

        // Vaciar carrito
        document.getElementById('clear-cart').addEventListener('click', () => {
            if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
                this.clearCart();
            }
        });

        // Checkout - abrir modal de métodos de pago si existe
        const checkoutBtn = document.getElementById('checkout');
        const paymentModal = document.getElementById('paymentModal');
        const confirmPaymentBtn = document.getElementById('confirmPayment');
        const cancelPaymentBtn = document.getElementById('cancelPayment');
        const closePaymentModalBtn = document.getElementById('closePaymentModal');
        const overlay = document.getElementById('overlay'); // overlay solo para carrito, no para pago

        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                if (!this.ensureAuthenticatedForCart()) return;

                if (this.items.length === 0) {
                    this.showNotification('El carrito está vacío', 'warning');
                    return;
                }

                if (paymentModal && confirmPaymentBtn && cancelPaymentBtn) {
                    paymentModal.classList.remove('hidden');
                } else {
                    // Si por alguna razón no existe el modal, usamos el flujo anterior
                    this.checkout();
                }
            });
        }

        // Eventos del modal de pago
        const closePaymentModal = () => {
            if (paymentModal) {
                paymentModal.classList.add('hidden');
            }
        };

        if (cancelPaymentBtn) {
            cancelPaymentBtn.addEventListener('click', () => {
                closePaymentModal();
            });
        }

        if (closePaymentModalBtn) {
            closePaymentModalBtn.addEventListener('click', () => {
                closePaymentModal();
            });
        }

        if (confirmPaymentBtn) {
            confirmPaymentBtn.addEventListener('click', () => {
                const selected = document.querySelector('input[name="payment-method"]:checked');
                const method = selected ? selected.value : 'tarjeta';
                closePaymentModal();
                this.checkout(method);
            });
        }

        // Cerrar carrito con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeCart();
            }
        });
    }
}

// Inicializar carrito
const cart = new CarritoCompras();
window.cart = cart;

