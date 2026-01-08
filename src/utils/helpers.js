// Utility functions
function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
}

function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

module.exports = { formatCurrency, generateId };
