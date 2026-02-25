const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const CartItem = require('./models/CartItem');

const app = express();
const PORT = process.env.PORT || 5002;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/zen_grocery_cart';

// Middleware
app.use(cors());
app.use(express.json());

// GET all cart items
app.get('/api/cart', async (req, res) => {
    try {
        const cartItems = await CartItem.find();
        res.json(cartItems);
    } catch (error) {
        console.error('Error fetching cart:', error.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// POST add item to cart
app.post('/api/cart', async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        if (!productId) {
            return res.status(400).json({ message: 'productId is required' });
        }

        const cartItem = new CartItem({
            productId,
            quantity: quantity || 1,
        });

        const savedItem = await cartItem.save();
        res.status(201).json(savedItem);
    } catch (error) {
        console.error('Error adding to cart:', error.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE remove item from cart
app.delete('/api/cart/:id', async (req, res) => {
    try {
        const item = await CartItem.findByIdAndDelete(req.params.id);
        if (!item) {
            return res.status(404).json({ message: 'Cart item not found' });
        }
        res.json({ message: 'Item removed from cart', item });
    } catch (error) {
        console.error('Error removing from cart:', error.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'Cart Service is running' });
});

// Connect to MongoDB and start server
mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log('Cart Service connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Cart Service running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    });
