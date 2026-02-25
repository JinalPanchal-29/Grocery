import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { useGrocery } from '../context/GroceryContext';

const CATEGORIES = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Snacks'];

const Home: React.FC = () => {
    const { products, addToCart, isInCart } = useGrocery();
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProducts =
        selectedCategory === 'All'
            ? products
            : products.filter((p) => p.category === selectedCategory);

    const handleAddToCart = async (product: any) => {
        await addToCart(product);
    };

    return (
        <Container className="py-4">
            {/* Hero Section */}
            <div
                className="text-center mb-5 p-5 rounded-4"
                style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: '#fff',
                }}
            >
                <h1 className="display-5 fw-bold mb-2">Fresh & Organic Groceries</h1>
                <p className="lead mb-0 opacity-75">
                    Handpicked quality products delivered to your doorstep
                </p>
            </div>

            {/* Category Filter */}
            <Row className="mb-4 align-items-center">
                <Col xs={12} md={4}>
                    <Form.Group>
                        <Form.Label className="fw-semibold text-muted small text-uppercase">
                            Filter by Category
                        </Form.Label>
                        <Form.Select
                            id="category-filter"
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="shadow-sm"
                            style={{
                                borderRadius: '12px',
                                border: '2px solid #e0e0e0',
                                padding: '10px 16px',
                                fontSize: '0.95rem',
                            }}
                        >
                            {CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>
                <Col xs={12} md={8} className="text-md-end mt-3 mt-md-0">
                    <span className="text-muted">
                        Showing <strong>{filteredProducts.length}</strong> products
                    </span>
                </Col>
            </Row>

            {/* Product Grid */}
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {filteredProducts.map((product) => {
                    const inCart = isInCart(product._id);
                    return (
                        <Col key={product._id}>
                            <Card
                                className="h-100 border-0 shadow-sm product-card"
                                style={{
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                                    (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.15)';
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                                    (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                                }}
                            >
                                <div style={{ overflow: 'hidden', height: '200px' }}>
                                    <Card.Img
                                        variant="top"
                                        src={product.imageUrl}
                                        alt={product.name}
                                        style={{
                                            height: '200px',
                                            objectFit: 'cover',
                                            transition: 'transform 0.4s ease',
                                        }}
                                        onMouseEnter={(e) => {
                                            (e.currentTarget as HTMLElement).style.transform = 'scale(1.08)';
                                        }}
                                        onMouseLeave={(e) => {
                                            (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                                        }}
                                    />
                                </div>
                                <Card.Body className="d-flex flex-column p-3">
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                        <Card.Title className="fw-bold mb-0" style={{ fontSize: '1.05rem' }}>
                                            {product.name}
                                        </Card.Title>
                                        <span
                                            className="badge rounded-pill"
                                            style={{
                                                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                                fontSize: '0.85rem',
                                                fontWeight: 600,
                                                padding: '6px 12px',
                                            }}
                                        >
                                            ${product.price.toFixed(2)}
                                        </span>
                                    </div>
                                    <Card.Text className="text-muted small mb-3">
                                        <span
                                            className="badge bg-light text-dark"
                                            style={{ borderRadius: '8px', fontWeight: 500 }}
                                        >
                                            {product.category}
                                        </span>
                                    </Card.Text>
                                    <div className="mt-auto">
                                        <Button
                                            id={`add-to-cart-${product._id}`}
                                            onClick={() => handleAddToCart(product)}
                                            disabled={inCart}
                                            className="w-100 fw-semibold border-0"
                                            style={{
                                                borderRadius: '12px',
                                                padding: '10px',
                                                background: inCart
                                                    ? 'linear-gradient(135deg, #00b09b, #96c93d)'
                                                    : 'linear-gradient(135deg, #e94560, #c23616)',
                                                opacity: 1,
                                                transition: 'all 0.3s ease',
                                            }}
                                        >
                                            {inCart ? '✓ Added to Cart' : '🛒 Add to Cart'}
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    );
                })}
            </Row>

            {filteredProducts.length === 0 && (
                <div className="text-center py-5">
                    <h4 className="text-muted">No products found in this category</h4>
                </div>
            )}
        </Container>
    );
};

export default Home;
