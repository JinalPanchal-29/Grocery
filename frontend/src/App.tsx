import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { GroceryProvider, useGrocery } from './context/GroceryContext';
import Header from './components/Header';
import Home from './components/Home';
import Cart from './components/Cart';
import LimitToast from './components/LimitToast';

const MainContent: React.FC = () => {
  const { currentView } = useGrocery();
  return currentView === 'home' ? <Home /> : <Cart />;
};

const App: React.FC = () => {
  return (
    <GroceryProvider>
      <div className="app-wrapper">
        <Header />
        <main className="main-content">
          <MainContent />
        </main>
        <LimitToast />
        <footer className="app-footer text-center py-3">
          <small className="text-muted">
            © 2026 Zen Grocery — Fresh & Organic Groceries
          </small>
        </footer>
      </div>
    </GroceryProvider>
  );
};

export default App;
