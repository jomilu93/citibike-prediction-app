import React from 'react';
import './SideMenu.css';

const SideMenu = ({ isOpen, onClose, onNavigate, userName = "Jose Miguel", hasCommutes }) => {
  const handleMenuItemClick = (item) => {
    onNavigate(item);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && <div className="side-menu-backdrop" onClick={onClose} />}

      {/* Side Menu Drawer */}
      <div className={`side-menu ${isOpen ? 'open' : ''}`}>
        {/* Profile Section */}
        <div className="side-menu-profile">
          <div className="profile-avatar">
            <div className="avatar-circle">
              <span className="avatar-initial">{userName.charAt(0)}</span>
            </div>
          </div>
          <h2 className="profile-name">{userName}</h2>
          <button
            className="view-profile-link"
            onClick={() => handleMenuItemClick('profile')}
          >
            View profile
          </button>
        </div>

        {/* Menu Items */}
        <nav className="side-menu-nav">
          <button
            className="menu-item"
            onClick={() => handleMenuItemClick('commute')}
          >
            <svg className="menu-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="currentColor"/>
            </svg>
            <span>Commute</span>
          </button>

          <button
            className="menu-item"
            onClick={() => handleMenuItemClick('membership')}
          >
            <svg className="menu-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="7" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M3 11h18" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>Annual membership</span>
          </button>

          <button
            className="menu-item"
            onClick={() => handleMenuItemClick('refer')}
          >
            <svg className="menu-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 8m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" stroke="currentColor" strokeWidth="2"/>
              <path d="M17 8m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" stroke="currentColor" strokeWidth="2"/>
              <path d="M7 8m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>Refer a friend</span>
          </button>

          <button
            className="menu-item"
            onClick={() => handleMenuItemClick('gift')}
          >
            <svg className="menu-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 110-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 100-5C13 2 12 7 12 7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Gift a membership</span>
          </button>

          <button
            className="menu-item"
            onClick={() => handleMenuItemClick('history')}
          >
            <svg className="menu-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="7" r="1.5" fill="currentColor"/>
              <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="2"/>
              <circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 11v4h5" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>Ride history</span>
          </button>

          <button
            className="menu-item"
            onClick={() => handleMenuItemClick('payment')}
          >
            <svg className="menu-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M2 10h20" stroke="currentColor" strokeWidth="2"/>
              <path d="M6 14h4" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>Payment</span>
          </button>

          <button
            className="menu-item"
            onClick={() => handleMenuItemClick('rewards')}
          >
            <svg className="menu-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
            <span>Rewards</span>
          </button>

          <button
            className="menu-item"
            onClick={() => handleMenuItemClick('help')}
          >
            <svg className="menu-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="12" cy="17" r="0.5" fill="currentColor" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            <span>Help</span>
          </button>

          <button
            className="menu-item"
            onClick={() => handleMenuItemClick('settings')}
          >
            <svg className="menu-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 1v6m0 6v6M23 12h-6m-6 0H1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M18.36 18.36l-2.12-2.12m-8.48 0l-2.12 2.12M18.36 5.64l-2.12 2.12m-8.48 0L5.64 5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>Settings</span>
          </button>
        </nav>
      </div>
    </>
  );
};

export default SideMenu;
