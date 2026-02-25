const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/zen_grocery_products';

const products = [
    // Fruits
    { name: 'Apple', price: 2.99, category: 'Fruits', imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=200&fit=crop' },
    { name: 'Banana', price: 1.49, category: 'Fruits', imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=200&fit=crop' },
    { name: 'Orange', price: 3.29, category: 'Fruits', imageUrl: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=300&h=200&fit=crop' },
    { name: 'Strawberry', price: 4.99, category: 'Fruits', imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300&h=200&fit=crop' },

    // Vegetables
    { name: 'Broccoli', price: 2.49, category: 'Vegetables', imageUrl: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=300&h=200&fit=crop' },
    { name: 'Carrot', price: 1.99, category: 'Vegetables', imageUrl: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&h=200&fit=crop' },
    { name: 'Spinach', price: 3.49, category: 'Vegetables', imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=200&fit=crop' },
    { name: 'Bell Pepper', price: 2.79, category: 'Vegetables', imageUrl: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300&h=200&fit=crop' },

    // Dairy
    { name: 'Whole Milk', price: 3.99, category: 'Dairy', imageUrl: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=200&fit=crop' },
    { name: 'Cheddar Cheese', price: 5.49, category: 'Dairy', imageUrl: 'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=300&h=200&fit=crop' },
    { name: 'Greek Yogurt', price: 4.29, category: 'Dairy', imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=200&fit=crop' },
    { name: 'Butter', price: 3.79, category: 'Dairy', imageUrl: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=200&fit=crop' },

    // Snacks
    { name: 'Potato Chips', price: 3.99, category: 'Snacks', imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=200&fit=crop' },
    { name: 'Granola Bar', price: 2.99, category: 'Snacks', imageUrl: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=300&h=200&fit=crop' },
    { name: 'Mixed Nuts', price: 6.49, category: 'Snacks', imageUrl: 'https://images.unsplash.com/photo-1536816579748-4ecb3f03d72a?w=300&h=200&fit=crop' },
    { name: 'Dark Chocolate', price: 4.99, category: 'Snacks', imageUrl: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=300&h=200&fit=crop' },
];

const seedDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB for seeding');

        await Product.deleteMany({});
        console.log('Cleared existing products');

        await Product.insertMany(products);
        console.log(`Seeded ${products.length} products successfully`);

        await mongoose.connection.close();
        console.log('Database connection closed');
        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error.message);
        process.exit(1);
    }
};

seedDB();
