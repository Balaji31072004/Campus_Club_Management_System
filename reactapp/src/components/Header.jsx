import React from 'react';
import '../styles/Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-background">
        <div className="header-pattern"></div>
      </div>
      <div className="header-content">
        <div className="header-left">
          <div className="logo-container">
            <img 
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop" 
              alt="University Logo" 
              className="logo"
            />
            <div className="logo-text">
              <h1 className="header-title">Campus Club Management System</h1>
              <p className="header-tagline">Create • Manage • Connect • Lead student organizations</p>
            </div>
          </div>
        </div>
        <div className="header-right">
          <div className="user-info">
            <img 
              src="https://ui-avatars.com/api/?name=Balaji&background=2563eb&color=fff&size=40" 
              alt="User Avatar" 
              className="user-avatar"
            />
            <div className="user-details">
              <span className="user-name">Balaji31072004</span>
              <span className="user-role">Administrator</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;