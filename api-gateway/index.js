const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());

// Proxy: /api/products -> Product Service (Port 5001)
app.use(
    '/api/products',
    createProxyMiddleware({
        target: 'http://localhost:5001',
        changeOrigin: true,
    })
);

// Proxy: /api/cart -> Cart Service (Port 5002)
app.use(
    '/api/cart',
    createProxyMiddleware({
        target: 'http://localhost:5002',
        changeOrigin: true,
    })
);

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'API Gateway is running' });
});

// Start Gateway
app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});
