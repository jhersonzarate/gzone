// header.js - comportamiento global del header y menú hamburguesa
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('.nav');
    const headerActions = document.querySelector('.header-actions');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('show');
            if (headerActions) {
                headerActions.classList.toggle('show');
            }
        });
    }
});
