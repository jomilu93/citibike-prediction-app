import React from 'react';
import './Header.css';
import citibikelogo from '../assets/citibike-logo.png';

const Header = ({
  onSearchClick,
  onMenuOpen,
  userName = "Jose Miguel",
  hasActiveRoute = false,
  routeSummary = null
}) => {
  return (
    <header className="app-header-main">
      <div className="header-left">
        <button className="hamburger-btn" aria-label="Menu" onClick={onMenuOpen}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <img src={citibikelogo} alt="CitiBike" className="citibike-logo" />
      </div>

      <button className="search-bar" onClick={onSearchClick}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="search-icon">
          <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <span className="search-placeholder">Get directions</span>
      </button>
    </header>
  );
};

export default Header;
