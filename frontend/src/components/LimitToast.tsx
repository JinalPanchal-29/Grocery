import React from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import { useGrocery } from '../context/GroceryContext';

const LimitToast: React.FC = () => {
    const { showLimitToast, setShowLimitToast } = useGrocery();

    return (
        <ToastContainer position="top-end" className="p-3" style={{ zIndex: 9999 }}>
            <Toast
                show={showLimitToast}
                onClose={() => setShowLimitToast(false)}
                delay={3500}
                autohide
                bg="warning"
            >
                <Toast.Header closeButton>
                    <strong className="me-auto">⚠️ Cart Limit Reached</strong>
                </Toast.Header>
                <Toast.Body className="fw-semibold">
                    You can only add up to <strong>10 items</strong> in your cart.
                </Toast.Body>
            </Toast>
        </ToastContainer>
    );
};

export default LimitToast;
