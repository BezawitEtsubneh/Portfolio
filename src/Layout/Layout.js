import React from 'react';
import Sidebar from '../components/Sidebar';
import './layout.css';

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
