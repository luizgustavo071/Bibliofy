import React from 'react';
import './style.css';

export default function Welcome({ onNavigate }) {
  return (
    <section className="welcome-container">
      <div className="welcome-content">
        <h2 className="main-headline">
          A biblioteca <span className="highlight-text">For You</span>
        </h2>
        
        
        <p className="sub-headline">
          O <span className="brand-inline">Bibliofy</span> conecta leitores a bibliotecas físicas parceiras. 
          Descubra a disponibilidade de títulos específicos e mapeie a distância em tempo real utilizando sua localização.
        </p>
        
        <button className="cta-button" onClick={() => onNavigate('cadastro')}>
          Começar Agora 
          <span className="cta-arrow">→</span>
        </button>
      </div>
    </section>
  );
}