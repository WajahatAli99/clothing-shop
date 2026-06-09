document.addEventListener('DOMContentLoaded', async () => {
    // Theme toggle logic
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.textContent = '☀️';
        }
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            themeToggle.textContent = isDark ? '☀️' : '🌙';
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }

    await loadCart();
});

async function loadCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    
    try {
        // Get cart items from API
        const response = await API.Cart.getCart();
        
        // Update cart count in header
        const summaryResponse = await API.Cart.getCartSummary();
        if (summaryResponse.success) {
            document.getElementById('cart-count').textContent = summaryResponse.data.summary.totalItems || 0;
        }

        if (response.success && response.data.length > 0) {
            cartItemsContainer.innerHTML = '';
            let subtotal = 0;

            for (const item of response.data) {
                // Fetch product details for each cart item
                const productResponse = await API.Products.getProduct(item.productId);
                if (productResponse.success) {
                    const product = productResponse.data;
                    const itemTotal = product.price * item.quantity;
                    subtotal += itemTotal;

                    const itemElement = document.createElement('div');
                    itemElement.className = 'cart-item';
                    
                    const imgSrc = (product.images && product.images.length > 0 && product.images[0].url)
                        ? product.images[0].url
                        : `https://source.unsplash.com/100x100/?${encodeURIComponent(product.name)}`;

                    itemElement.innerHTML = `
                        <div class="cart-item-image">
                            <img src="${imgSrc}" alt="${product.name}" style="width:100%; height:100%; object-fit:cover; border-radius:4px;" onerror="this.src='https://source.unsplash.com/100x100/?clothes'">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${product.name}</div>
                            <div class="cart-item-info">Size: ${item.size} | Color: ${item.color}</div>
                            <div class="cart-item-price">$${product.price.toFixed(2)}</div>
                        </div>
                        <div class="quantity-controls">
                            <span>Qty: ${item.quantity}</span>
                        </div>
                        <div style="font-weight: bold;">
                            $${itemTotal.toFixed(2)}
                        </div>
                    `;
                    cartItemsContainer.appendChild(itemElement);
                }
            }

            document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
            document.getElementById('cart-total').textContent = `$${subtotal.toFixed(2)}`;
            cartSummary.style.display = 'block';

        } else {
            cartItemsContainer.innerHTML = '<p>Your cart is empty. <a href="index.html">Continue shopping</a></p>';
            cartSummary.style.display = 'none';
        }
    } catch (error) {
        console.error('Error loading cart:', error);
        cartItemsContainer.innerHTML = '<p class="error" style="color:red;">Failed to load cart items. Please try again later.</p>';
    }
}
