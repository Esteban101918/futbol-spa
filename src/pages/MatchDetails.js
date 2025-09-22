// src/pages/MatchDetails.js
import React, { useEffect } from 'react';
import useFocusOnMount from '../hooks/useFocusOnMount';
import { useParams, useNavigate } from 'react-router-dom';

export default function MatchDetails({ partidos }) {
    const { id } = useParams();
    const match = partidos.find(p => String(p.id) === String(id));
    const navigate = useNavigate();

    useFocusOnMount('h1, h2');

    useEffect(() => {
        // si no encuentra el partido, volver a la lista
        if (!match) {
            navigate('/', { replace: true });
        }
    }, [match, navigate]);

    if (!match) return null;

    return (
        <main id="maincontent" tabIndex={-1} aria-label={`Detalles del partido ${match.equipo1} vs ${match.equipo2}`}>
            <h2>{match.equipo1} vs {match.equipo2}</h2>
            <img src={match.imagen} alt={`Foto del partido entre ${match.equipo1} y ${match.equipo2}`} />
            <p>{match.desc}</p>

            <section aria-labelledby="estadisticas-title">
                <h3 id="estadisticas-title">Descripción ampliada</h3>
                <p className="long">Este segmento ofrece más contexto: historia entre los equipos, estilo de juego, jugadores clave y expectativas. Este texto busca enriquecer la experiencia sin fechas ni horarios, solo contenido descriptivo.</p>
            </section>

            <button onClick={() => navigate(-1)} className="link-button">Volver</button>
        </main>
    );
}
