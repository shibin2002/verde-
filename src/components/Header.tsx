import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
      style={{
        padding: '20px 60px',
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
      }}
    >
      <nav className="max-w-full mx-auto flex items-center justify-center">
        {/* Logo */}
        <div className="flex items-center" style={{ marginRight: '60px' }}>
          <img 
            src="/logo.png" 
            alt="Verde Logo" 
            style={{
              height: '50px',
              width: 'auto',
            }}
          />
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center">
          <a 
            href="#home" 
            className="transition-colors duration-200"
            style={{ 
              fontSize: '15px', 
              fontWeight: '400',
              color: '#666666',
              marginRight: '15px',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#333333';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#666666';
            }}
          >
            Home
          </a>
          <span style={{ color: '#CCCCCC', marginRight: '15px', fontSize: '15px' }}>|</span>
          
          <a 
            href="#shop" 
            className="transition-colors duration-200"
            style={{ 
              fontSize: '15px', 
              fontWeight: '400',
              color: '#666666',
              marginRight: '15px',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#333333';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#666666';
            }}
          >
            Shope
          </a>
          <span style={{ color: '#CCCCCC', marginRight: '15px', fontSize: '15px' }}>|</span>
          
          <a 
            href="#collections" 
            className="transition-colors duration-200"
            style={{ 
              fontSize: '15px', 
              fontWeight: '400',
              color: '#666666',
              marginRight: '15px',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#333333';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#666666';
            }}
          >
            Collections
          </a>
          <span style={{ color: '#CCCCCC', marginRight: '15px', fontSize: '15px' }}>|</span>
          
          <a 
            href="#inspirations" 
            className="transition-colors duration-200"
            style={{ 
              fontSize: '15px', 
              fontWeight: '400',
              color: '#666666',
              marginRight: '15px',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#333333';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#666666';
            }}
          >
            Inspirations
          </a>
          <span style={{ color: '#CCCCCC', marginRight: '15px', fontSize: '15px' }}>|</span>
          
          <a 
            href="#about" 
            className="transition-colors duration-200"
            style={{ 
              fontSize: '15px', 
              fontWeight: '400',
              color: '#666666',
              marginRight: '15px',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#333333';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#666666';
            }}
          >
            About Verde
          </a>
          <span style={{ color: '#CCCCCC', marginRight: '15px', fontSize: '15px' }}>|</span>
          
          <a 
            href="#contact" 
            className="transition-colors duration-200"
            style={{ 
              fontSize: '15px', 
              fontWeight: '400',
              color: '#666666',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#333333';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#666666';
            }}
          >
            Contact
          </a>
        </div>

        {/* Icons */}
        <div className="flex items-center" style={{ gap: '12px', marginLeft: '60px' }}>
          <button 
            className="transition-colors duration-200"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '50%',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#F5F5F5';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            aria-label="User Account"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <circle cx="12" cy="8" r="3"></circle>
              <path d="M6.168 18.849A6 6 0 0 1 12 16a6 6 0 0 1 5.832 2.849"></path>
            </svg>
          </button>
          
          <button 
            className="transition-colors duration-200"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '50%',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#F5F5F5';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            aria-label="Language"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
          </button>
          
          <button 
            className="transition-colors duration-200"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '50%',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#F5F5F5';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            aria-label="Shopping Cart"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
              <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"></path>
              <path d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"></path>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;