import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const location = useLocation();

  const menuItems = [
    { label: 'หน้าแรก', path: '/' },
    { label: 'ผู้ชาย', path: '/category/men' },
    { label: 'ผู้หญิง', path: '/category/women' },
    { label: 'อุปกรณ์มวยไทย', path: '/category/muaythai' },
    { label: 'โปรโมชั่น', path: '/category/promotion' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              MUAY THAI PRO
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-foreground/80 hover:text-primary transition-colors duration-200 relative group ${
                  location.pathname === item.path ? 'text-primary' : ''
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 ${
                  location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <Link to="/cart" className="relative p-2 hover:bg-muted rounded-full transition-colors duration-200">
              <ShoppingCart className="w-5 h-5 text-foreground/80" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-primary to-secondary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {getTotalItems()}
                </span>
              )}
            </Link>
            <Link to="/login" className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all duration-300">
              <User className="w-4 h-4" />
              <span>เข้าสู่ระบบ</span>
            </Link>
            <button
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors duration-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6 text-foreground/80" /> : <Menu className="w-6 h-6 text-foreground/80" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-3 text-foreground/80 hover:text-primary hover:bg-muted px-4 rounded-lg transition-colors duration-200 ${
                  location.pathname === item.path ? 'text-primary bg-muted' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="w-full mt-4 flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full"
            >
              <User className="w-4 h-4" />
              <span>เข้าสู่ระบบ</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
