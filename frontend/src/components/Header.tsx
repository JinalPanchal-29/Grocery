import React from 'react';
import { Navbar, Container, Nav, Badge } from 'react-bootstrap';
import { useGrocery } from '../context/GroceryContext';

const Header: React.FC = () => {
    const { currentView, setCurrentView, cartItems } = useGrocery();

    return (
        <Navbar
            expand="lg"
            fixed="top"
            className="shadow-sm"
            style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
            }}
            variant="dark"
        >
            <Container>
                <Navbar.Brand
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        setCurrentView('home');
                    }}
                    className="fw-bold fs-4"
                    style={{ letterSpacing: '1px' }}
                >
                    <span role="img" aria-label="leaf" style={{ marginRight: '8px' }}>
                        🥬
                    </span>
                    <span>Zen Grocery</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="main-navbar" />
                <Navbar.Collapse id="main-navbar">
                    <Nav className="ms-auto">
                        <Nav.Link
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setCurrentView('home');
                            }}
                            className={`mx-2 fw-semibold ${currentView === 'home' ? 'active' : ''}`}
                            style={{
                                color: currentView === 'home' ? '#e94560' : '#ffffffcc',
                                transition: 'color 0.3s ease',
                            }}
                        >
                            🏠 Home
                        </Nav.Link>
                        <Nav.Link
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setCurrentView('cart');
                            }}
                            className={`mx-2 fw-semibold ${currentView === 'cart' ? 'active' : ''}`}
                            style={{
                                color: currentView === 'cart' ? '#e94560' : '#ffffffcc',
                                transition: 'color 0.3s ease',
                            }}
                        >
                            🛒 Cart{' '}
                            {cartItems.length > 0 && (
                                <Badge
                                    pill
                                    bg="danger"
                                    style={{
                                        fontSize: '0.75rem',
                                        animation: 'pulse 2s infinite',
                                    }}
                                >
                                    {cartItems.length}
                                </Badge>
                            )}
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;
