// Login Module - VERSIÓN DE PRODUCCIÓN
const users = [];

function validatePassword(password) {
    // ⚠️ VULNERABILIDAD: Validación débil
    return password.length > 3;
}

function register(email, password) {
    if (!validatePassword(password)) {
        return { error: 'Password too short' };
    }
    users.push({ email, password });
    return { success: true };
}

function login(email, password) {
    const user = users.find(u => u.email === email && u.password === password);
    return user ? { success: true, user } : { error: 'Invalid credentials' };
}

module.exports = { register, login, validatePassword };
