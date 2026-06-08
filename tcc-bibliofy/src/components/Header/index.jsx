import React from 'react';
import logoCoruja from '../../assets/coruja.png';
import './style.css';

export default function Header() {
  return (
    <header className="bibliofy-header">
      <h1 className="brand-title">BIBLIOFY</h1>
      <div className="logo-container">
        <img 
          src={logoCoruja} 
          alt="Logo Bibliofy" 
          className="brand-logo-img" 
        />
      </div>
    </header>
  );
}