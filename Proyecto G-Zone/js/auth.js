// ================================================
// Clase SistemaAutenticacion
// Responsabilidad:
//  - Gestionar el registro, inicio y cierre de sesión de los usuarios.
//  - Centralizar el manejo de usuarios utilizando localStorage.
// Relación con el sistema:
//  - Es utilizada por las demás páginas (login, catálogo, usuario)
//    para saber si hay un usuario autenticado y adaptar la interfaz.
// Nota para sustentación:
//  En la exposición se puede explicar que esta clase concentra toda la
//  lógica de autenticación para no repetir código en cada página.
// ================================================

// Sistema de Autenticación - auth.js
class SistemaAutenticacion {
    constructor() {
        this.currentUser = null;
        this.users = this.loadUsers();
        this.init();
    }

    // Inicializar sistema de autenticación
    init() {
        this.checkAuthStatus();
        this.updateUI();
    }

    // Cargar usuarios desde localStorage
    loadUsers() {
        const savedUsers = localStorage.getItem('gamestore_users');
        return savedUsers ? JSON.parse(savedUsers) : [];
    }

    // Guardar usuarios en localStorage
    saveUsers() {
        localStorage.setItem('gamestore_users', JSON.stringify(this.users));
    }

    // Verificar estado de autenticación
    checkAuthStatus() {
        // Primero intentamos recuperar desde localStorage (recordar sesión)
        let savedUser = localStorage.getItem('gamestore_current_user');

        // Si no existe en localStorage, intentamos desde sessionStorage
        if (!savedUser) {
            savedUser = sessionStorage.getItem('gamestore_current_user');
        }

        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        } else {
            this.currentUser = null;
        }
    }

    // Registrar nuevo usuario
    register(userData) {
        const { firstname, lastname, email, password, confirmPassword, birthdate, newsletter } = userData;

        // Validaciones
        if (!this.validateEmail(email)) {
            throw new Error('El formato del email no es válido');
        }

        if (password.length < 6) {
            throw new Error('La contraseña debe tener al menos 6 caracteres');
        }

        if (password !== confirmPassword) {
            throw new Error('Las contraseñas no coinciden');
        }

        if (this.emailExists(email)) {
            throw new Error('Ya existe una cuenta con este email');
        }

        if (!this.isValidAge(birthdate)) {
            throw new Error('Debes ser mayor de 13 años para crear una cuenta');
        }

        // Crear nuevo usuario
        const newUser = {
            id: this.generateUserId(),
            firstname: firstname.trim(),
            lastname: lastname.trim(),
            email: email.toLowerCase().trim(),
            password: this.hashPassword(password),
            birthdate,
            newsletter: newsletter || false,
            createdAt: new Date().toISOString(),
            lastLogin: null,
            isActive: true,
            avatar: this.generateAvatar(firstname, lastname),
            preferences: {
                language: 'es',
                currency: 'EUR',
                notifications: true
            },
            gameLibrary: [],
            purchaseHistory: []
        };

        this.users.push(newUser);
        this.saveUsers();

        return newUser;
    }

    // Iniciar sesión
    login(email, password, rememberMe = false) {
        const user = this.users.find(u => u.email === email.toLowerCase().trim());

        if (!user) {
            throw new Error('No existe una cuenta con este email');
        }

        if (!user.isActive) {
            throw new Error('Esta cuenta ha sido desactivada');
        }

        if (!this.verifyPassword(password, user.password)) {
            throw new Error('Contraseña incorrecta');
        }

        // Actualizar último login
        user.lastLogin = new Date().toISOString();
        this.saveUsers();

        // Establecer usuario actual
        this.currentUser = user;
        
        if (rememberMe) {
            localStorage.setItem('gamestore_current_user', JSON.stringify(user));
        } else {
            sessionStorage.setItem('gamestore_current_user', JSON.stringify(user));
        }

        // Actualizar UI del header después de iniciar sesión
        this.updateUI();

        return user;
    }

    // Cerrar sesión
    logout() {
        this.currentUser = null;
        localStorage.removeItem('gamestore_current_user');
        sessionStorage.removeItem('gamestore_current_user');

        // Actualizar UI del header después de cerrar sesión
        this.updateUI();
        
        // Redirigir a página principal
        window.location.href = 'index.html';
    }

        // Verificar si el usuario está autenticado
    isAuthenticated() {
        return this.currentUser !== null;
    }

    // Exigir autenticación en una página
    requireAuth(redirectPage) {
        if (this.isAuthenticated()) return true;

        const target = redirectPage || window.location.pathname.split('/').pop() || 'index.html';
        window.location.href = `login.html?redirect=${encodeURIComponent(target)}`;
        return false;
    }

    // Obtener usuario actual
    getCurrentUser() {
        return this.currentUser;
    }

    // Actualizar perfil de usuario
    updateProfile(updates) {
        if (!this.isAuthenticated()) {
            throw new Error('Debes estar autenticado para actualizar el perfil');
        }

        const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
        if (userIndex === -1) {
            throw new Error('Usuario no encontrado');
        }

        // Actualizar datos
        Object.assign(this.users[userIndex], updates);
        this.currentUser = this.users[userIndex];
        
        this.saveUsers();
        localStorage.setItem('gamestore_current_user', JSON.stringify(this.currentUser));

        return this.currentUser;
    }

    // Cambiar contraseña
    changePassword(currentPassword, newPassword) {
        if (!this.isAuthenticated()) {
            throw new Error('Debes estar autenticado para cambiar la contraseña');
        }

        if (!this.verifyPassword(currentPassword, this.currentUser.password)) {
            throw new Error('La contraseña actual es incorrecta');
        }

        if (newPassword.length < 6) {
            throw new Error('La nueva contraseña debe tener al menos 6 caracteres');
        }

        const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
        this.users[userIndex].password = this.hashPassword(newPassword);
        this.currentUser.password = this.users[userIndex].password;

        this.saveUsers();
        localStorage.setItem('gamestore_current_user', JSON.stringify(this.currentUser));
    }

    
    // Restablecer contraseña por email (uso desde pantalla de acceso)
    resetPasswordByEmail(email, newPassword) {
        if (!this.validateEmail(email)) {
            throw new Error('El formato del email no es válido');
        }

        if (!newPassword || newPassword.length < 6) {
            throw new Error('La nueva contraseña debe tener al menos 6 caracteres');
        }

        const normalizedEmail = email.toLowerCase().trim();
        const userIndex = this.users.findIndex(u => u.email === normalizedEmail);

        if (userIndex === -1) {
            throw new Error('No existe una cuenta con este email');
        }

        // Actualizar contraseña hasheada
        this.users[userIndex].password = this.hashPassword(newPassword);

        // Si el usuario está logueado y coincide, actualizarlo también
        if (this.currentUser && this.currentUser.email === normalizedEmail) {
            this.currentUser.password = this.users[userIndex].password;
            localStorage.setItem('gamestore_current_user', JSON.stringify(this.currentUser));
        }

        this.saveUsers();
    }

// Validar email
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Verificar si el email ya existe
    emailExists(email) {
        return this.users.some(u => u.email === email.toLowerCase().trim());
    }

    // Validar edad
    isValidAge(birthdate) {
        const today = new Date();
        const birth = new Date(birthdate);
        const age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            return age - 1 >= 13;
        }
        
        return age >= 13;
    }

    // Generar ID único para usuario
    generateUserId() {
        return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Hash simple de contraseña (en producción usar bcrypt)
    hashPassword(password) {
        // Implementación simple para demo - en producción usar bcrypt
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convertir a 32bit integer
        }
        return hash.toString();
    }

    // Verificar contraseña
    verifyPassword(password, hash) {
        return this.hashPassword(password) === hash;
    }

    // Generar avatar con iniciales
    generateAvatar(firstname, lastname) {
        const initials = (firstname.charAt(0) + lastname.charAt(0)).toUpperCase();
        const colors = ['#6c5ce7', '#a29bfe', '#fd79a8', '#fdcb6e', '#e17055', '#00b894', '#00cec9', '#0984e3'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        return {
            initials,
            color,
            type: 'initials'
        };
    }

    // Actualizar UI según estado de autenticación
    updateUI() {
        const userMenuContainer = document.querySelector('.header-actions');
        if (!userMenuContainer) return;

        // Buscar elementos existentes
        let loginBtn = document.getElementById('login-btn');
        let userMenu = document.getElementById('user-menu');

        if (this.isAuthenticated()) {
            // Usuario autenticado - mostrar menú de usuario
            if (loginBtn) {
                loginBtn.remove();
            }

            if (!userMenu) {
                userMenu = this.createUserMenu();
                userMenuContainer.insertBefore(userMenu, userMenuContainer.lastElementChild);
            }
        } else {
            // Usuario no autenticado - mostrar botón de login
            if (userMenu) {
                userMenu.remove();
            }

            if (!loginBtn) {
                loginBtn = this.createLoginButton();
                userMenuContainer.insertBefore(loginBtn, userMenuContainer.lastElementChild);
            }
        }
    }

    // Crear botón de login
    createLoginButton() {
        const loginBtn = document.createElement('a');
        loginBtn.id = 'login-btn';
        loginBtn.href = 'login.html';
        loginBtn.className = 'login-btn';
        loginBtn.innerHTML = '<i class="fas fa-user"></i> Iniciar Sesión';
        return loginBtn;
    }

    // Crear menú de usuario
    createUserMenu() {
        const user = this.getCurrentUser();

        // Contenedor para el avatar dentro del header
        const userMenu = document.createElement('div');
        userMenu.id = 'user-menu';
        userMenu.className = 'user-menu';

        const avatar = document.createElement('div');
        avatar.className = 'user-avatar';
        avatar.textContent = user.avatar.initials;
        avatar.style.backgroundColor = user.avatar.color;
        avatar.addEventListener('click', () => this.toggleUserDropdown());
        userMenu.appendChild(avatar);

        // Dropdown global (fuera del header, al final del body)
        let dropdown = document.getElementById('user-dropdown');
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.id = 'user-dropdown';
            dropdown.className = 'user-dropdown';
            document.body.appendChild(dropdown);
        }

        dropdown.innerHTML = `
            <div class="user-info">
                <h4>${user.firstname} ${user.lastname}</h4>
                <p>${user.email}</p>
            </div>
            <div class="user-menu-items">
                <a href="usuario.html" class="user-menu-item">
                    <i class="fas fa-gamepad"></i>
                    Mi Biblioteca
                </a>
                <a href="#" class="user-menu-item" onclick="authSystem.showProfile()">
                    <i class="fas fa-user-cog"></i>
                    Mi Perfil
                </a>
                <a href="#" class="user-menu-item" onclick="authSystem.showPurchaseHistory()">
                    <i class="fas fa-history"></i>
                    Historial de Compras
                </a>
                <a href="#" class="user-menu-item logout" onclick="authSystem.logout()">
                    <i class="fas fa-sign-out-alt"></i>
                    Cerrar Sesión
                </a>
            </div>
        `;

        return userMenu;
    }


// Toggle dropdown de usuario
    toggleUserDropdown() {
        const dropdown = document.getElementById('user-dropdown');
        const avatar = document.querySelector('#user-menu .user-avatar');

        if (!dropdown || !avatar) return;

        // Calcular posición relativa al avatar (viewport)
        const rect = avatar.getBoundingClientRect();
        const top = rect.bottom + 8;
        const right = Math.max(16, window.innerWidth - rect.right - 8);

        dropdown.style.top = `${top}px`;
        dropdown.style.right = `${right}px`;

        dropdown.classList.toggle('show');

        // Cerrar dropdown al hacer clic fuera
        const handleClickOutside = (e) => {
            if (!e.target.closest('#user-menu') && !e.target.closest('#user-dropdown')) {
                dropdown.classList.remove('show');
                document.removeEventListener('click', handleClickOutside);
            }
        };

        document.addEventListener('click', handleClickOutside);
    }


// Mostrar perfil (placeholder)
    showProfile() {
        alert('Funcionalidad de perfil en desarrollo');
    }

    // Mostrar historial de compras (placeholder)
    showPurchaseHistory() {
        alert('Funcionalidad de historial en desarrollo');
    }

    // Login social (placeholder)
    socialLogin(provider) {
        alert(`Login con ${provider} en desarrollo`);
    }

    // Recuperar contraseña (placeholder)
    forgotPassword(email) {
        if (!this.validateEmail(email)) {
            throw new Error('El formato del email no es válido');
        }

        const user = this.users.find(u => u.email === email.toLowerCase().trim());
        if (!user) {
            throw new Error('No existe una cuenta con este email');
        }

        // En producción, enviar email de recuperación
        alert('Se ha enviado un enlace de recuperación a tu email (funcionalidad en desarrollo)');
    }
}

// Inicializar sistema de autenticación
const authSystem = new SistemaAutenticacion();

// Funciones globales para uso en HTML
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function socialLogin(provider) {
    authSystem.socialLogin(provider);
}

