import React, { useState } from 'react';
import Layout from './components/sections/Layout';
import Header from './components/Header';
import Welcome from './components/sections/Welcome';
import Hero from './components/sections/Hero';
import Dashboard from './components/sections/Dashboard'; 
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  return (
    <Layout>
      <Header />
      
      {currentScreen === 'home' && (
        <Welcome onNavigate={setCurrentScreen} />
      )}
      
      {currentScreen === 'cadastro' && (
        <Hero onNavigate={setCurrentScreen} />
      )}
      
      {currentScreen === 'dashboard' && (
        <Dashboard onNavigate={setCurrentScreen} />
      )}

      <Footer />
    </Layout>
  );
}

export default App;