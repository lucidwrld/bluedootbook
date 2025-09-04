import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';

interface HeaderProps {
  currentView: 'products' | 'cart' | 'admin';
  setCurrentView: (view: 'products' | 'cart' | 'admin') => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView, onLogout }) => {
  const { state } = useAppContext();
  
  const cartItemsCount = state.cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-white sticky top-0 z-10 shadow-sm p-2 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center h-fit lg:h-16">
          <div className="flex w-full lg:w-fit justify-between items-center">
            <h1 className="text-sm lg:text-xl font-bold text-indigo-600">Bluedootbook Assessment</h1>
            <button
              onClick={() => setCurrentView('cart')}
              className="relative p-2 text-gray-600 lg:hidden hover:text-gray-800 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
          
          <nav className="flex flex-col-reverse lg:flex-row w-full lg:w-fit lg:items-center gap-y-4 space-x-4">
            <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentView('products')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentView === 'products'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setCurrentView('admin')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                currentView === 'admin'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Admin
            </button>
            </div>
            <button
              onClick={() => setCurrentView('cart')}
              className="relative p-2 text-gray-600 hidden lg:flex hover:text-gray-800 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
            <div className="flex justify-between lg:justify-center !ml-0 lg:!ml-[16px] w-full lg:w-fit items-center lg:space-x-2">
              <span className="text-sm text-gray-600">
                Welcome, {state.user?.username}
              </span>
              <button
                onClick={onLogout}
                className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                Logout
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;