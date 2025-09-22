// src/components/MatchCard.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function MatchCard({ match }) {
    return (
        <article className="match-card" role="region" aria-label={`Partido ${match.equipo1} vs ${match.equipo2}`}>
            <img src={match.imagen} alt={`Foto del partido entre ${match.equipo1} y ${match.equipo2}`} />
            <h3>{match.equipo1} vs {match.equipo2}</h3>
            <p>{match.desc}</p>
            <Link to={`/match/${match.id}`} className="primary" aria-label={`Ver detalles de ${match.equipo1} contra ${match.equipo2}`}>Ver detalles</Link>
        </article>
    );
}

