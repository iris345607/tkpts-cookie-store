const products = [
    {
        id: 1,
        name: 'Шоколадная крошка',
        price: 100,
        unit: 'шт',
        image: 'images/cookie1.jpg'
    },
    {
        id: 2,
        name: 'Имбирный пряник',
        price: 150,
        unit: 'шт',
        image: 'images/cookie2.jpg'
    },
    {
        id: 3,
        name: 'Ассорти',
        price: 500,
        unit: 'набор',
        image: 'images/cookie3.jpg'
    },
    {
        id: 4,
        name: 'Овсянное',
        price: 100,
        unit: 'шт',
        image: 'images/cookie4.jpg'
    },
    {
        id: 5,
        name: 'Домашнее',
        price: 200,
        unit: 'шт',
        image: 'images/cookie5.jpg'
    },
    {
        id: 6,
        name: 'С джемом',
        price: 300,
        unit: 'шт',
        image: 'images/cookie6.jpg'
    }
];

let cart = [];

function renderProducts() {
    const container = document.getElementById('products');
    container.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${p.name}</h3>
                <p class="product-price">${p.price} ₽ / ${p.unit}</p>
                <button class="add-btn" onclick="addToCart(${p.id})">В корзину</button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCart();
    showToast(`🐻 «${product.name}» добавлено в корзину`);
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    updateCart();
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    updateCart();
}

function updateCart() {
    const countEl = document.getElementById('cartCount');
    const itemsEl = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');

    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    countEl.textContent = totalCount;

    if (cart.length === 0) {
        itemsEl.innerHTML = '<p class="empty-cart">Корзина пока пуста...</p>';
        totalEl.textContent = '0';
        return;
    }

    itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} ₽ × ${item.qty} = ${item.price * item.qty} ₽</div>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeItem(${item.id})">🗑</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    totalEl.textContent = total;
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');

document.getElementById('cartBtn').addEventListener('click', () => {
    cartPanel.classList.add('active');
    cartOverlay.classList.add('active');
});

function closeCart() {
    cartPanel.classList.remove('active');
    cartOverlay.classList.remove('active');
}

document.getElementById('closeCart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

const modalOverlay = document.getElementById('modalOverlay');

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('Сначала добавьте товары в корзину 🍪');
        return;
    }
    closeCart();
    modalOverlay.classList.add('active');
});

document.getElementById('cancelOrder').addEventListener('click', () => {
    modalOverlay.classList.remove('active');
});

document.getElementById('orderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    modalOverlay.classList.remove('active');
    showToast('✅ Заказ принят! Спасибо за покупку 🐻');
    cart = [];
    updateCart();
    e.target.reset();
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});

renderProducts();
updateCart();
