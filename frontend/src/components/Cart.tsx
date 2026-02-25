import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useGrocery } from '../context/GroceryContext';

const Cart: React.FC = () => {
    const { cartItems, products, removeFromCart, setCurrentView } = useGrocery();

    const cartWithDetails = cartItems.map((item) => {
        const product = products.find((p) => p._id === item.productId);
        return {
            ...item,
            product,
        };
    });

    const totalPrice = cartWithDetails.reduce((sum, item) => {
        return sum + (item.product?.price || 0) * item.quantity;
    }, 0);

    if (cartItems.length === 0) {
        return (
            <Container className="py-5 text-center">
                <div
                    className="mx-auto p-5 rounded-4"
                    style={{
                        maxWidth: '500px',
                        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                    }}
                >
                    <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🛒</div>
                    <h3 className="fw-bold mb-3">No items in your cart!</h3>
                    <p className="text-muted mb-4">Browse our collection and add some items</p>
                    <Button
                        onClick={() => setCurrentView('home')}
                        className="fw-semibold border-0 px-4 py-2"
                        style={{
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        }}
                    >
                        Start Shopping
                    </Button>
                </div>
            </Container>
        );
    }

    return (
        <Container className="py-4">
            <h2 className="fw-bold mb-4">
                <span role="img" aria-label="cart">🛒</span> Your Cart{' '}
                <span className="text-muted fs-5">({cartItems.length} items)</span>
            </h2>

            <Row>
                <Col lg={8}>
                    {cartWithDetails.map((item) => (
                        <Card
                            key={item._id}
                            className="mb-3 border-0 shadow-sm"
                            style={{
                                borderRadius: '16px',
                                overflow: 'hidden',
                                transition: 'transform 0.2s ease',
                            }}
                        >
                            <Card.Body className="p-0">
                                <Row className="g-0 align-items-center">
                                    <Col xs={3} md={2}>
                                        <img
                                            src={item.product?.imageUrl || ''}
                                            alt={item.product?.name || 'Product'}
                                            className="w-100"
                                            style={{
                                                height: '100px',
                                                objectFit: 'cover',
                                            }}
                                        />
                                    </Col>
                                    <Col xs={5} md={6} className="px-3">
                                        <h6 className="fw-bold mb-1">{item.product?.name || 'Unknown Product'}</h6>
                                        <div className="text-muted small mb-1">
                                            <span className="badge bg-light text-dark me-2">
                                                {item.product?.category || 'General'}
                                            </span>
                                            Qty: {item.quantity}
                                        </div>
                                    </Col>
                                    <Col xs={2} md={2} className="text-center">
                                        <span
                                            className="fw-bold"
                                            style={{
                                                color: '#764ba2',
                                                fontSize: '1.1rem',
                                            }}
                                        >
                                            ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                                        </span>
                                    </Col>
                                    <Col xs={2} md={2} className="text-center">
                                        <Button
                                            id={`remove-item-${item._id}`}
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={() => removeFromCart(item._id)}
                                            style={{
                                                borderRadius: '10px',
                                                transition: 'all 0.3s ease',
                                            }}
                                        >
                                            ✕ Remove
                                        </Button>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    ))}
                </Col>

                {/* Order Summary */}
                <Col lg={4}>
                    <Card
                        className="border-0 shadow-sm sticky-top"
                        style={{
                            borderRadius: '16px',
                            top: '100px',
                            background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
                            color: '#fff',
                        }}
                    >
                        <Card.Body className="p-4">
                            <h5 className="fw-bold mb-4">Order Summary</h5>
                            <hr style={{ borderColor: '#ffffff33' }} />
                            {cartWithDetails.map((item) => (
                                <div key={item._id} className="d-flex justify-content-between mb-2">
                                    <span className="opacity-75 small">{item.product?.name || 'Product'}</span>
                                    <span className="fw-semibold small">
                                        ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                            <hr style={{ borderColor: '#ffffff33' }} />
                            <div className="d-flex justify-content-between mb-3">
                                <span className="fw-bold fs-5">Total</span>
                                <span
                                    className="fw-bold fs-5"
                                    style={{ color: '#e94560' }}
                                >
                                    ${totalPrice.toFixed(2)}
                                </span>
                            </div>
                            <Button
                                className="w-100 fw-semibold border-0 py-2"
                                style={{
                                    borderRadius: '12px',
                                    background: 'linear-gradient(135deg, #e94560, #c23616)',
                                    fontSize: '1rem',
                                }}
                            >
                                Proceed to Checkout
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Cart;
