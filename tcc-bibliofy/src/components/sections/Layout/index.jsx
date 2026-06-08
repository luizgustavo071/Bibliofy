import React from 'react';
import './style.css';

export default function Layout({ children }) {
  return (
    <div className="bibliofy-layout-container">
      {children}
    </div>
  );
}