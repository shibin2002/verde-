import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Disable body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      // Store the current scroll position
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
    } else {
      // Restore scroll position
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
        isScrolled ? 'bg-white/40 backdrop-blur-lg shadow-lg border-b border-white/15' : 'bg-transparent'
      }`}
      style={{
        padding: '20px 20px',
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.35)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px) saturate(180%)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px) saturate(180%)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.15)' : 'none',
        boxShadow: isScrolled ? '0 8px 32px rgba(0, 0, 0, 0.09)' : 'none',
        width: '100%',
        maxWidth: '100vw',
      }}
    >
      <nav className="max-w-full mx-auto flex items-center justify-between px-4 sm:px-8 lg:px-16">
        {/* Logo - Always visible */}
        <div className="flex items-center flex-shrink-0 z-10">
          <img 
            src="/logo.png" 
            alt="Verde Logo" 
            className="transition-all duration-300"
            style={{
              height: isScrolled ? '40px' : '50px',
              width: 'auto',
              minHeight: '40px',
            }}
          />
        </div>

        {/* Desktop Navigation Links - Hidden on tablet and mobile */}
        <div className="hidden lg:flex items-center absolute left-1/2 transform -translate-x-1/2">
          <a 
            href="#home" 
            className="transition-colors duration-200"
            style={{ 
              fontSize: '15px', 
              fontWeight: '400',
              color: isScrolled ? '#666666' : '#666666',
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
              color: isScrolled ? '#666666' : '#666666',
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
              color: isScrolled ? '#666666' : '#666666',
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
              color: isScrolled ? '#666666' : '#666666',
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
              color: isScrolled ? '#666666' : '#666666',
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
              color: isScrolled ? '#666666' : '#666666',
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

        {/* Mobile & Tablet Menu Button & Icons */}
        <div className="flex items-center" style={{ gap: '12px' }}>
          {/* Mobile & Tablet Menu Button */}
          <button 
            className="lg:hidden transition-colors duration-200"
            onClick={toggleMobileMenu}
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
            aria-label="Toggle Mobile Menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          {/* Desktop Icons - Only show on large screens */}
          <div className="hidden lg:flex items-center" style={{ gap: '12px' }}>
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

          {/* Mobile & Tablet Icons - Show cart icon */}
          <div className="lg:hidden flex items-center" style={{ gap: '8px' }}>
            <button 
              className="transition-colors duration-200"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '6px',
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
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
                <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"></path>
                <path d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"></path>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile & Tablet Menu */}
      <div 
        className={`lg:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6">
          {/* Close Button */}
          <div className="flex justify-end mb-8">
            <button 
              onClick={closeMobileMenu}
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
              aria-label="Close Menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <nav className="flex flex-col space-y-6">
            <a 
              href="#home" 
              onClick={closeMobileMenu}
              className="transition-colors duration-200"
              style={{ 
                fontSize: '18px', 
                fontWeight: '400',
                color: '#666666',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid #F0F0F0',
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
            
            <a 
              href="#shop" 
              onClick={closeMobileMenu}
              className="transition-colors duration-200"
              style={{ 
                fontSize: '18px', 
                fontWeight: '400',
                color: '#666666',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid #F0F0F0',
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
            
            <a 
              href="#collections" 
              onClick={closeMobileMenu}
              className="transition-colors duration-200"
              style={{ 
                fontSize: '18px', 
                fontWeight: '400',
                color: '#666666',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid #F0F0F0',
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
            
            <a 
              href="#inspirations" 
              onClick={closeMobileMenu}
              className="transition-colors duration-200"
              style={{ 
                fontSize: '18px', 
                fontWeight: '400',
                color: '#666666',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid #F0F0F0',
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
            
            <a 
              href="#about" 
              onClick={closeMobileMenu}
              className="transition-colors duration-200"
              style={{ 
                fontSize: '18px', 
                fontWeight: '400',
                color: '#666666',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid #F0F0F0',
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
            
            <a 
              href="#contact" 
              onClick={closeMobileMenu}
              className="transition-colors duration-200"
              style={{ 
                fontSize: '18px', 
                fontWeight: '400',
                color: '#666666',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid #F0F0F0',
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
          </nav>

          {/* Mobile Menu Icons */}
          <div className="flex items-center justify-center mt-8 pt-6 border-t border-gray-200" style={{ gap: '20px' }}>
            <button 
              className="transition-colors duration-200"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '12px',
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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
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
                padding: '12px',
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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666666" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;