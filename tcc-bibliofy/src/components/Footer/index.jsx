import React from 'react';
import './style.css';

export default function Footer() {
  return (
    <footer className="bibliofy-footer">
      <p>&copy; {new Date().getFullYear()} Bibliofy - Sistema de Busca de Acervos Físicos</p>
    </footer>
  );
}