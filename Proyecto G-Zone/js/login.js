// ================================================
// Clase PaginaAcceso
// Responsabilidad:
//  - Gestionar los formularios de inicio de sesión y registro.
//  - Coordinar con SistemaAutenticacion para autenticar al usuario.
// Relación con el sistema:
//  - Es la puerta de entrada a las funcionalidades personalizadas del
//    usuario, como su perfil y su biblioteca de juegos.
// Nota para sustentación:
//  Aquí se puede explicar cómo se maneja el cambio de formulario (login /
//  registro) y cómo se valida que el usuario exista.
// ================================================

// JavaScript para la página de login (login.html)
class PaginaAcceso {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.checkRedirect();
    }

    // Verificar si el usuario ya está autenticado
    checkRedirect() {
        if (authSystem.isAuthenticated()) {
            // Redirigir a la página de usuario si ya está autenticado
            window.location.href = 'usuario.html';
        }
    }

    // Vincular eventos
    bindEvents() {
        // Formulario de login
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Formulario de registro
        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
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

        // Validación en tiempo real
        this.setupRealTimeValidation();

        // Enlace "¿Olvidaste tu contraseña?"
        const forgotLink = document.getElementById('forgot-password-link');
        if (forgotLink) {
            forgotLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.openResetModal();
            });
        }

        // Modal de restablecimiento de contraseña
        const resetModal = document.getElementById('reset-password-modal');
        const closeResetBtn = document.getElementById('close-reset-modal');
        const resetForm = document.getElementById('reset-password-form');

        if (closeResetBtn && resetModal) {
            closeResetBtn.addEventListener('click', () => this.closeResetModal());
        }

        if (resetModal) {
            resetModal.addEventListener('click', (e) => {
                if (e.target === resetModal) {
                    this.closeResetModal();
                }
            });
        }

        if (resetForm) {
            resetForm.addEventListener('submit', (e) => this.handleResetPassword(e));
        }
    }


    openResetModal() {
        const modal = document.getElementById('reset-password-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        modal.classList.add('active');

        const emailInput = document.getElementById('reset-email');
        if (emailInput) {
            emailInput.focus();
        }
    }

    closeResetModal() {
        const modal = document.getElementById('reset-password-modal');
        if (!modal) return;
        modal.classList.remove('active');
        modal.classList.add('hidden');

        // Limpiar formulario
        const form = document.getElementById('reset-password-form');
        if (form) {
            form.reset();
        }
    }

    // Manejar restablecimiento de contraseña
    handleResetPassword(e) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const email = formData.get('email');
        const newPassword = formData.get('password');
        const confirmPassword = formData.get('passwordConfirm');

        try {
            if (newPassword !== confirmPassword) {
                throw new Error('Las contraseñas no coinciden');
            }

            authSystem.resetPasswordByEmail(email, newPassword);
            this.showNotification('Contraseña actualizada correctamente. Ahora puedes iniciar sesión.', 'success');
            this.closeResetModal();
            // Cambiar a la pestaña de login por si estaba en registro
            switchToLogin();
        } catch (error) {
            this.showNotification(error.message, 'error');
        }
    }

    // Manejar login
    handleLogin(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');
        const rememberMe = document.getElementById('remember-me').checked;

        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        try {
            // Mostrar estado de carga
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Iniciando sesión...';
            submitBtn.disabled = true;

            // Simular delay de red
            setTimeout(() => {
                try {
                    const user = authSystem.login(email, password, rememberMe);
                    
                    this.showNotification('¡Bienvenido de vuelta!', 'success');
                    
                    // Redirigir después de un breve delay
                    setTimeout(() => {
                        const redirectUrl = new URLSearchParams(window.location.search).get('redirect') || 'usuario.html';
                        window.location.href = redirectUrl;
                    }, 1500);
                    
                } catch (error) {
                    this.showNotification(error.message, 'error');
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }
            }, 1000);

        } catch (error) {
            this.showNotification(error.message, 'error');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    // Manejar registro
    handleRegister(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const userData = {
            firstname: formData.get('name'),
            lastname: formData.get('lastname'),
            email: formData.get('email'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword'),
            birthdate: formData.get('birthdate'),
            newsletter: document.getElementById('newsletter').checked
        };

        // Verificar términos y condiciones
        if (!document.getElementById('accept-terms').checked) {
            this.showNotification('Debes aceptar los términos y condiciones', 'error');
            return;
        }

        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        try {
            // Mostrar estado de carga
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creando cuenta...';
            submitBtn.disabled = true;

            // Simular delay de red
            setTimeout(() => {
                try {
                    const newUser = authSystem.register(userData);
                    
                    this.showNotification('¡Cuenta creada exitosamente! Iniciando sesión...', 'success');
                    
                    // Auto-login después del registro
                    setTimeout(() => {
                        authSystem.login(userData.email, userData.password, true);
                        window.location.href = 'usuario.html';
                    }, 2000);
                    
                } catch (error) {
                    this.showNotification(error.message, 'error');
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }
            }, 1500);

        } catch (error) {
            this.showNotification(error.message, 'error');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    // Configurar validación en tiempo real
    setupRealTimeValidation() {
        // Validación de email
        const emailInputs = document.querySelectorAll('input[type="email"]');
        emailInputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.value && !authSystem.validateEmail(input.value)) {
                    this.showFieldError(input, 'Formato de email inválido');
                } else {
                    this.clearFieldError(input);
                }
            });
        });

        // Validación de contraseña
        const passwordInputs = document.querySelectorAll('input[type="password"]');
        passwordInputs.forEach(input => {
            if (input.id.includes('register')) {
                input.addEventListener('input', () => {
                    if (input.value.length > 0 && input.value.length < 6) {
                        this.showFieldError(input, 'Mínimo 6 caracteres');
                    } else {
                        this.clearFieldError(input);
                    }
                });
            }
        });

        // Validación de confirmación de contraseña
        const confirmPasswordInput = document.getElementById('register-confirm-password');
        const passwordInput = document.getElementById('register-password');
        
        if (confirmPasswordInput && passwordInput) {
            confirmPasswordInput.addEventListener('input', () => {
                if (confirmPasswordInput.value && confirmPasswordInput.value !== passwordInput.value) {
                    this.showFieldError(confirmPasswordInput, 'Las contraseñas no coinciden');
                } else {
                    this.clearFieldError(confirmPasswordInput);
                }
            });
        }

        // Validación de fecha de nacimiento
        const birthdateInput = document.getElementById('register-birthdate');
        if (birthdateInput) {
            birthdateInput.addEventListener('change', () => {
                if (birthdateInput.value && !authSystem.isValidAge(birthdateInput.value)) {
                    this.showFieldError(birthdateInput, 'Debes ser mayor de 13 años');
                } else {
                    this.clearFieldError(birthdateInput);
                }
            });
        }
    }

    // Mostrar error en campo
    showFieldError(input, message) {
        this.clearFieldError(input);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #e74c3c;
            font-size: 0.8rem;
            margin-top: 0.25rem;
            display: flex;
            align-items: center;
            gap: 0.25rem;
        `;
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        
        input.parentNode.appendChild(errorDiv);
        input.style.borderColor = '#e74c3c';
    }

    // Limpiar error de campo
    clearFieldError(input) {
        const existingError = input.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        input.style.borderColor = '';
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


// Funciones globales para cambiar entre formularios
function switchToRegister() {
    const loginContainer = document.getElementById('login-form-container');
    const registerContainer = document.getElementById('register-form-container');
    if (!loginContainer || !registerContainer) return;

    loginContainer.classList.add('hidden');
    registerContainer.classList.remove('hidden');

    const tabs = document.querySelectorAll('.auth-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    if (tabs[1]) tabs[1].classList.add('active');
}

function switchToLogin() {
    const loginContainer = document.getElementById('login-form-container');
    const registerContainer = document.getElementById('register-form-container');
    if (!loginContainer || !registerContainer) return;

    registerContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');

    const tabs = document.querySelectorAll('.auth-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    if (tabs[0]) tabs[0].classList.add('active');
}


// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.loginPage = new PaginaAcceso();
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