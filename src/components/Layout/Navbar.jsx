import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search } from 'lucide-react';
import useCartStore from '../../hooks/useCartStore';

const Header = () => {
  const { getTotalItems, toggleCart } = useCartStore();
  const totalItems = getTotalItems(); // Call the function

  const handleCartClick = () => {
    toggleCart();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-fable-secondary/90 backdrop-blur-sm transition-colors duration-fable-slow ease-fable-ease">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left Navigation */}
        <nav className="flex space-x-8 text-body">
          <Link to="/shop" className="hover:text-fable-accent transition-colors">Shop</Link>
          <Link to="/about" className="hover:text-fable-accent transition-colors">About</Link>
        </nav>

        {/* Logo / Brand */}
        <Link to="/" className="text-h2 font-serif">
          Kine
        </Link>

        {/* Right Navigation */}
        <div className="flex items-center space-x-6">
          {/* Search Button */}
          <button className="p-2 hover:text-fable-accent transition-colors">
            <Search size={20} />
          </button>

          {/* Cart Button */}
          <button
            onClick={handleCartClick}
            className="relative p-2 hover:text-fable-accent transition-colors"
          >
            <ShoppingCart size={20} />

            {/* Cart Badge */}
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center text-xs bg-fable-accent text-white rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;