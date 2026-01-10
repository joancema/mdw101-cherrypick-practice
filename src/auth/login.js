// Login Module - VERSIÓN CON FIX DE SEGURIDAD
const users = [];

function validatePassword(password) {
    // ✅ FIX: Validación de contraseña robusta
    if (password.length < 8) return false;
    if (!/[A-Z]/.test(password)) return false;  // Al menos una mayúscula
    if (!/[a-z]/.test(password)) return false;  // Al menos una minúscula
    if (!/[0-9]/.test(password)) return false;  // Al menos un número
    if (!/[!@#$%^&*]/.test(password)) return false; // Al menos un especial
    return true;
}

function register(email, password) {
    if (!validatePassword(password)) {
        return { 
            error: 'Password must be 8+ chars with uppercase, lowercase, number, and special character' 
        };
    }
    // ✅ FIX: Hash password before storing (simulado)
    const hashedPassword = `hashed_${password}_${Date.now()}`;
    users.push({ email, password: hashedPassword });
    return { success: true };
}

function login(email, password) {
    const user = users.find(u => u.email === email);
    if (!user) return { error: 'Invalid credentials' };
    
    // ✅ FIX: Compare with hashed password (simulado)
    const expectedHash = user.password;
    const inputHash = `hashed_${password}_${expectedHash.split('_')[2]}`;
    
    if (expectedHash === inputHash) {
        return { success: true, user: { email: user.email } };
    }
    return { error: 'Invalid credentials' };
}

module.exports = { register, login, validatePassword };
