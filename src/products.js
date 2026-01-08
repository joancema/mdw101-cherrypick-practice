// Product catalog
const products = [
    { id: 1, name: 'Laptop', price: 999.99 },
    { id: 2, name: 'Mouse', price: 29.99 },
    { id: 3, name: 'Keyboard', price: 79.99 }
];

function getProducts() {
    return products;
}

function getProduct(id) {
    return products.find(p => p.id === id);
}

module.exports = { getProducts, getProduct };
