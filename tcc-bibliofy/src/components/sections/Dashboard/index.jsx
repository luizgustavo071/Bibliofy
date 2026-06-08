import React, { useEffect } from 'react';
import './style.css';

export default function Dashboard({ onNavigate }) {
  
  useEffect(() => {
    document.body.classList.add('dashboard-active-bg');
    
    
    return () => {
      document.body.classList.remove('dashboard-active-bg');
    };
  }, []);

  const cardsData = [
    {
      id: 1,
      tipo: 'Livro Destaque',
      titulo: 'O Codificador Limpo',
      descricao: 'Disponível na Biblioteca Central (A 1.2km de você). Reserve para retirada imediata.',
      badge: 'Disponível'
    },
    {
      id: 2,
      tipo: 'Biblioteca Parceira',
      titulo: 'Biblioteca Vila Nova',
      descricao: 'Mais de 4.500 títulos de tecnologia e literatura clássica integrados ao sistema.',
      badge: 'Aberta'
    },
    {
      id: 3,
      tipo: 'Mais Buscado',
      titulo: 'Design Patterns em JS',
      descricao: '3 exemplares encontrados na Biblioteca Setorial Norte com rotas de mapas ativas.',
      badge: 'Alta Busca'
    }
  ];

  return (
    <section className="dash-home-container">
      <div className="dash-hero-header">
        <span className="dash-welcome-badge">Painel do Leitor</span>
        <h2 className="dash-main-headline">
          Explore o acervo físico <br />
          <span className="dash-highlight-text">disponível agora</span>
        </h2>
        <p className="dash-sub-headline">
          Selecione um card abaixo para traçar rotas em tempo real, verificar horários de funcionamento ou reservar títulos diretamente.
        </p>
      </div>

      <div className="dash-cards-grid">
        {cardsData.map((card) => (
          <div key={card.id} className="dash-interactive-card">
            <div className="card-image-placeholder">
              <span className="card-badge">{card.badge}</span>
              <div className="placeholder-icon">📖</div>
            </div>
            <div className="card-body">
              <span className="card-category">{card.tipo}</span>
              <h3 className="card-title">{card.titulo}</h3>
              <p className="card-description">{card.descricao}</p>
              
              <div className="card-actions">
                <button className="card-btn-primary">Ver no Mapa</button>
                <button className="card-btn-secondary">Detalhes</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="dash-logout-btn" onClick={() => onNavigate('home')}>
        ← Sair do Painel
      </button>
    </section>
  );
}