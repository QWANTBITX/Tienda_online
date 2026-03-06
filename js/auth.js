import api from './api.js';

const loginView = document.getElementById('login-form-view');
const registerView = document.getElementById('register-form-view');

document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const target = tab.dataset.tab;

        // Update tabs
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll(`.auth-tab[data-tab="${target}"]`).forEach(t => t.classList.add('active'));

        // Update views
        if (target === 'login') {
            loginView.style.display = 'block';
            registerView.style.display = 'none';
        } else {
            loginView.style.display = 'none';
            registerView.style.display = 'block';
        }
    });
});

// register form logic
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nombre = document.getElementById('reg-nombre').value;
        const apellido = document.getElementById('reg-apellido').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;

        try {
            await api.registerUser({ nombre, apellido, email, password });
            localStorage.setItem('user', JSON.stringify({ nombre, apellido, email }));
            alert('¡Registro exitoso!');
            window.location.href = 'index.html';
        } catch (error) {
            alert(`Error: ${error.message}`);
        }
    });
}

// Login logic
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    localStorage.setItem('user', JSON.stringify({ email, nombre: email.split('@')[0], apellido: '' }));
    window.location.href = 'index.html';
});
