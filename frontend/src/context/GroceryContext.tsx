import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Product, CartItem, ViewType } from '../types';

const API_BASE = 'http://localhost:5000';

interface GroceryContextType {
    products: Product[];
    cartItems: CartItem[];
    currentView: ViewType;
    setCurrentView: (view: ViewType) => void;
    addToCart: (product: Product) => Promise<boolean>;
    removeFromCart: (id: string) => Promise<void>;
    isInCart: (productId: string) => boolean;
    showLimitToast: boolean;
    setShowLimitToast: (show: boolean) => void;
}

const GroceryContext = createContext<GroceryContextType | undefined>(undefined);

export const useGrocery = (): GroceryContextType => {
    const context = useContext(GroceryContext);
    if (!context) {
        throw new Error('useGrocery must be used within a GroceryProvider');
    }
    return context;
};

export const GroceryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [currentView, setCurrentView] = useState<ViewType>('home');
    const [showLimitToast, setShowLimitToast] = useState(false);

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch(`${API_BASE}/api/products`);
                const data = await res.json();
                setProducts(data);
            } catch (error) {
                console.error('Failed to fetch products:', error);
            }
        };
        fetchProducts();
    }, []);

    // Fetch cart items
    const fetchCart = useCallback(async () => {
        try {
            const res = await fetch(`${API_BASE}/api/cart`);
            const data = await res.json();
            setCartItems(data);
        } catch (error) {
            console.error('Failed to fetch cart:', error);
        }
    }, []);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    // Add to cart
    const addToCart = async (product: Product): Promise<boolean> => {
        if (cartItems.length >= 10) {
            setShowLimitToast(true);
            return false;
        }

        try {
            const res = await fetch(`${API_BASE}/api/cart`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    productId: product._id,
                    quantity: 1,
                }),
            });
            const newItem = await res.json();
            setCartItems((prev) => [...prev, newItem]);
            return true;
        } catch (error) {
            console.error('Failed to add to cart:', error);
            return false;
        }
    };

    // Remove from cart
    const removeFromCart = async (id: string) => {
        try {
            await fetch(`${API_BASE}/api/cart/${id}`, { method: 'DELETE' });
            setCartItems((prev) => prev.filter((item) => item._id !== id));
        } catch (error) {
            console.error('Failed to remove from cart:', error);
        }
    };

    // Check if product is in cart
    const isInCart = (productId: string): boolean => {
        return cartItems.some((item) => item.productId === productId);
    };

    return (
        <GroceryContext.Provider
            value={{
                products,
                cartItems,
                currentView,
                setCurrentView,
                addToCart,
                removeFromCart,
                isInCart,
                showLimitToast,
                setShowLimitToast,
            }}
        >
            {children}
        </GroceryContext.Provider>
    );
};
