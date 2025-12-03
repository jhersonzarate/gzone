// ================================================
// Clase PaginaContacto
// Responsabilidad:
//  - Administrar el formulario de contacto.
//  - Validar los datos ingresados y mostrar mensajes al usuario.
// Relación con el sistema:
//  - Mantiene la misma línea de diseño y estructura que el resto de
//    páginas, pero enfocada en la comunicación con el cliente.
// Nota para sustentación:
//  Sirve como ejemplo de cómo se separa la lógica de cada página en un
//  archivo JavaScript propio, manteniendo el proyecto organizado.
// ================================================

// JavaScript para la página de contacto (contactanos.html)
class PaginaContacto {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
    }

    // Vincular eventos
    bindEvents() {
        // Formulario de contacto
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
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

    // Manejar envío del formulario
    handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };

        // Validar datos
        if (!this.validateForm(data)) {
            return;
        }

        // Simular envío del formulario
        this.submitForm(data);
    }

    // Validar formulario
    validateForm(data) {
        const errors = [];

        if (!data.name || data.name.trim().length < 2) {
            errors.push('El nombre debe tener al menos 2 caracteres');
        }

        if (!data.email || !this.isValidEmail(data.email)) {
            errors.push('Por favor ingresa un email válido');
        }

        if (!data.subject) {
            errors.push('Por favor selecciona un asunto');
        }

        if (!data.message || data.message.trim().length < 10) {
            errors.push('El mensaje debe tener al menos 10 caracteres');
        }

        if (errors.length > 0) {
            this.showNotification(errors.join('<br>'), 'error');
            return false;
        }

        return true;
    }

    // Validar email
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Enviar formulario
    submitForm(data) {
        const submitBtn = document.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Mostrar estado de carga
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;

        // Simular envío
        setTimeout(() => {
            this.showNotification('¡Mensaje enviado correctamente! Te responderemos pronto.', 'success');
            
            // Resetear formulario
            document.getElementById('contact-form').reset();
            
            // Restaurar botón
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Log para desarrollo
            console.log('Formulario enviado:', data);
        }, 2000);
    }

    // Mostrar notificación
    showNotification(message, type = 'info') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        // Agregar estilos si no existen
        if (!document.getElementById('notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    max-width: 400px;
                    padding: 1rem;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    z-index: 10000;
                    animation: slideIn 0.3s ease;
                }
                .notification-success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
                .notification-error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
                .notification-info { background: #d1ecf1; color: #0c5460; border: 1px solid #bee5eb; }
                .notification-content { display: flex; align-items: center; gap: 0.5rem; }
                .notification-close { background: none; border: none; cursor: pointer; margin-left: auto; }
                @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
            `;
            document.head.appendChild(styles);
        }

        // Agregar al DOM
        document.body.appendChild(notification);

        // Evento para cerrar
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });

        // Auto-cerrar después de 5 segundos
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    // Obtener icono de notificación
    getNotificationIcon(type) {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            info: 'fa-info-circle',
            warning: 'fa-exclamation-triangle'
        };
        return icons[type] || 'fa-info-circle';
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
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {window.contactPage = new PaginaContacto();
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