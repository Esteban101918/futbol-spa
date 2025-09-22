// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import SkipLink from './components/SkipLink';
import MatchList from './pages/MatchList';
import MatchDetails from './pages/MatchDetails';
import AccessibilityInfo from './pages/AccessibilityInfo';
import ContactForm from './components/ContactForm';
import partido1 from './assets/images/partido1.jpg';
import partido2 from './assets/images/partido2.jpg';
import partido3 from './assets/images/partido3.jpg';
import './styles/App.css';

function App() {
  const partidos = [
    { id: 1, equipo1: "Barcelona", equipo2: "Real Madrid", desc: "Un clásico del fútbol español con gran rivalidad histórica.", imagen: partido1 },
    { id: 2, equipo1: "Liverpool", equipo2: "Chelsea", desc: "Dos gigantes de la Premier League luchando por la gloria.", imagen: partido2 },
    { id: 3, equipo1: "PSG", equipo2: "Bayern", desc: "Duelo internacional con estrellas del fútbol mundial.", imagen: partido3 },
  ];

  return (
    <BrowserRouter>
      <SkipLink />
      <Header />
      <Routes>
        <Route path="/" element={<MatchList partidos={partidos} />} />
        <Route path="/match/:id" element={<MatchDetails partidos={partidos} />} />
        <Route path="/accesibilidad" element={<AccessibilityInfo />} />
        <Route path="/contacto" element={<ContactForm />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;

