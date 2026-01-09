// Enhanced Login UI
function renderLoginForm() {
    return `
        <form id="login-form">
            <h2>Welcome Back!</h2>
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
            <div class="divider">OR</div>
            ${require('./oauth').renderLoginButtons()}
        </form>
    `;
}

module.exports = { renderLoginForm };
