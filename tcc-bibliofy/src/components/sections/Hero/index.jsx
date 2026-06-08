import React, { useState } from 'react';
import './style.css';

export default function Hero({ onNavigate }) {
  const [formData, setFormData] = useState({
    nomeCompleto: '',
    email: '',
    senha: '',
    confirmarSenha: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = (e) => {
  e.preventDefault();
  console.log("Dados enviados:", formData);
  
  onNavigate('dashboard'); 
};

  return (
    <section className="hero-register-container">
      <div className="register-card">
        <form onSubmit={handleRegister} className="register-form">
          <div className="form-group">
            <label htmlFor="nomeCompleto">NOME COMPLETO</label>
            <input type="text" id="nomeCompleto" name="nomeCompleto" value={formData.nomeCompleto} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="email">EMAIL</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="senha">SENHA:</label>
            <input type="password" id="senha" name="senha" value={formData.senha} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label htmlFor="confirmarSenha">CONFIRMAR SENHA</label>
            <input type="password" id="confirmarSenha" name="confirmarSenha" value={formData.confirmarSenha} onChange={handleChange} required />
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">ENTRAR</button>
            <button type="button" className="back-btn" onClick={() => onNavigate('home')}>
              Voltar para o Início
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}