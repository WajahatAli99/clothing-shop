// Mock Data
const mockProducts = [
    {
        _id: '1',
        name: 'Classic White T-Shirt',
        brand: 'ClothStore Basics',
        category: 'shirts',
        gender: 'men',
        price: 19.99,
        size: ['S', 'M', 'L', 'XL'],
        color: ['White'],
        availableStock: 50,
        description: 'A comfortable classic white t-shirt made from 100% organic cotton.',
        images: [{ url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80' }],
        createdAt: new Date('2024-01-01').toISOString()
    },
    {
        _id: '2',
        name: 'Blue Denim Jeans',
        brand: 'DenimCo',
        category: 'jeans',
        gender: 'men',
        price: 49.99,
        size: ['30', '32', '34', '36'],
        color: ['Blue'],
        availableStock: 30,
        description: 'Durable and stylish blue jeans perfect for everyday wear.',
        images: [{ url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80' }],
        createdAt: new Date('2024-01-02').toISOString()
    },
    {
        _id: '3',
        name: 'Leather Jacket',
        brand: 'MotoWear',
        category: 'jackets',
        gender: 'men',
        price: 129.99,
        size: ['M', 'L', 'XL'],
        color: ['Black', 'Brown'],
        availableStock: 5,
        description: 'Premium leather jacket with classic styling.',
        images: [{ url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80' }],
        createdAt: new Date('2024-01-03').toISOString()
    },
    {
        _id: '4',
        name: 'Summer Floral Dress',
        brand: 'SummerBreeze',
        category: 'dresses',
        gender: 'women',
        price: 39.99,
        size: ['XS', 'S', 'M'],
        color: ['Floral'],
        availableStock: 0,
        description: 'Light and airy floral dress for summer days.',
        images: [{ url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80' }],
        createdAt: new Date('2024-01-04').toISOString()
    },
    {
        _id: '5',
        name: 'Graphic Print Tee',
        brand: 'StreetWear',
        category: 'shirts',
        gender: 'men',
        price: 24.99,
        size: ['S', 'M', 'L'],
        color: ['Black', 'Grey'],
        availableStock: 15,
        description: 'Cool graphic print t-shirt for a casual look.',
        images: [{ url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80' }],
        createdAt: new Date('2024-01-05').toISOString()
    },
    {
        _id: '6',
        name: 'Slim Fit Black Jeans',
        brand: 'DenimCo',
        category: 'jeans',
        gender: 'men',
        price: 54.99,
        size: ['28', '30', '32'],
        color: ['Black'],
        availableStock: 20,
        description: 'Sleek slim fit black jeans.',
        images: [{ url: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80' }],
        createdAt: new Date('2024-01-06').toISOString()
    }
    ,
    {
        _id: '7',
        name: "Kids Cartoon Tee",
        brand: 'LittleWear',
        category: 'shirts',
        gender: 'children',
        ageGroup: '3-5',
        price: 12.99,
        size: ['2T', '3T', '4T'],
        color: ['Yellow', 'Blue'],
        availableStock: 25,
        description: 'Fun cartoon tee for kids.',
        images: [{ url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&q=80' }],
        createdAt: new Date('2024-02-01').toISOString()
    }
];

// In-memory Cart (persisted to localStorage)
let cart = JSON.parse(localStorage.getItem('clothstore_cart') || '[]');

function saveCart() {
    localStorage.setItem('clothstore_cart', JSON.stringify(cart));
}

// Simulate network delay
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

const ProductAPI = {
    async getProducts(params = {}) {
        await delay();
        let products = [...mockProducts];
        
        // Sorting
        if (params.sortBy) {
            products.sort((a, b) => {
                let valA = a[params.sortBy];
                let valB = b[params.sortBy];
                if (valA < valB) return params.sortOrder === 'desc' ? 1 : -1;
                if (valA > valB) return params.sortOrder === 'desc' ? -1 : 1;
                return 0;
            });
        }
        
        return { success: true, data: { products, pagination: { currentPage: 1, totalPages: 1 } } };
    },
    
    async getProduct(id) {
        await delay();
        const product = mockProducts.find(p => p._id === id);
        return { success: !!product, data: product };
    },
    
    async getProductsByCategory(category, params = {}) {
        await delay();
        let products = mockProducts.filter(p => p.category === category);
        
        if (params.sortBy) {
            products.sort((a, b) => {
                let valA = a[params.sortBy];
                let valB = b[params.sortBy];
                if (valA < valB) return params.sortOrder === 'desc' ? 1 : -1;
                if (valA > valB) return params.sortOrder === 'desc' ? -1 : 1;
                return 0;
            });
        }
        
        return { success: true, data: { products, pagination: { currentPage: 1, totalPages: 1 } } };
    },
    
    async searchProducts(query, params = {}) {
        await delay();
        const lowerQuery = query.toLowerCase();
        let products = mockProducts.filter(p => 
            (p.name || '').toLowerCase().includes(lowerQuery) || 
            (p.description || '').toLowerCase().includes(lowerQuery) ||
            (p.brand || '').toLowerCase().includes(lowerQuery)
        );
        
        if (params.sortBy) {
            products.sort((a, b) => {
                let valA = a[params.sortBy];
                let valB = b[params.sortBy];
                if (valA < valB) return params.sortOrder === 'desc' ? 1 : -1;
                if (valA > valB) return params.sortOrder === 'desc' ? -1 : 1;
                return 0;
            });
        }
        
        return { success: true, data: { products, pagination: { currentPage: 1, totalPages: 1 } } };
    }
};

const CartAPI = {
    async getCart() {
        await delay();
        return { success: true, data: cart };
    },
    
    async addToCart(productId, quantity, size, color) {
        await delay();
        const existingItem = cart.find(item => item.productId === productId && item.size === size && item.color === color);
        if (existingItem) {
            existingItem.quantity += parseInt(quantity);
        } else {
            cart.push({ productId, quantity: parseInt(quantity), size, color });
        }
        saveCart();
        return { success: true, data: cart };
    },
    
    async getCartSummary() {
        await delay();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        return { success: true, data: { summary: { totalItems } } };
    },
    
    async syncCart() {
        await delay();
        return { success: true, data: { hasChanges: false, changes: [] } };
    }
};

const APIUtils = {
    handleError(error, context = 'API') {
        console.error(`[${context}] Error:`, error);
        return error.message || 'An unexpected error occurred.';
    }
};

window.API = {
    Products: ProductAPI,
    Cart: CartAPI,
    Utils: APIUtils
};