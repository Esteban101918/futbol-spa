// src/pages/MatchList.js
import React from 'react';
import MatchCard from '../components/MatchCard';
import useFocusOnMount from '../hooks/useFocusOnMount';

export default function MatchList({ partidos }) {
    useFocusOnMount('h1, h2');

    return (
        <main id="maincontent" tabIndex={-1} aria-label="Lista de partidos" className="matches">
            <h2>Partidos destacados</h2>
            <p className="intro">A continuación encontrarás una selección de partidos destacados con descripciones, imágenes alternativas y botones con enfoque claro.</p>
            <section aria-label="Lista de tarjetas de partidos" className="card-grid">
                {partidos.map((m) => (
                    <MatchCard key={m.id} match={m} />
                ))}
            </section>
        </main>
    );
}
