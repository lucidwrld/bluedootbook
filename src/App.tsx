import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Login from './components/Login';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'products' | 'cart' | 'admin'>('products');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('products');
  };

  if (!isLoggedIn) {
    return (
      <AppProvider>
        <Login onLogin={handleLogin} />
      </AppProvider>
    );
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <Header
          currentView={currentView}
          setCurrentView={setCurrentView}
          onLogout={handleLogout}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {currentView === 'products' && <ProductList />}
          {currentView === 'cart' && (
            <Cart onBackToProducts={() => setCurrentView('products')} />
          )}
          {currentView === 'admin' && <AdminPanel />}
        </main>
      </div>
    </AppProvider>
  );
};

export default App;