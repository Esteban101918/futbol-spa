// src/pages/Highlights.js
import React from 'react';
import useFocusOnMount from '../hooks/useFocusOnMount';

export default function Highlights() {
    useFocusOnMount('h1, h2');

    return (
        <main id="maincontent" tabIndex={-1} aria-label="Momentos destacados del fútbol">
            <h2>Momentos más destacados del fútbol</h2>

            <p>Revive las jugadas más memorables de algunos de los jugadores más icónicos del fútbol.</p>

            <ul>
                <li><strong>Ronaldinho:</strong> La “Elástica” contra el Chelsea y su gol desde media cancha.</li>
                <li><strong>Lionel Messi:</strong> El gol contra Getafe en 2007, regateando a medio equipo rival.</li>
                <li><strong>Cristiano Ronaldo:</strong> El famoso salto y volea en la final de la Champions 2018.</li>
                <li><strong>Zlatan Ibrahimović:</strong> Gol de chilena desde fuera del área con el PSG.</li>
                <li><strong>Diego Maradona:</strong> “La mano de Dios” y el gol del siglo contra Inglaterra en 1986.</li>
                <li><strong>David Beckham:</strong> Tiros libres imposibles y asistencias legendarias.</li>
                <li><strong>Neymar Jr:</strong> Dribles espectaculares en el Barcelona y goles en finales importantes.</li>
            </ul>

            <h3>Cómo disfrutar</h3>
            <ol>
                <li>Busca los videos de estas jugadas en plataformas de fútbol o YouTube.</li>
                <li>Observa los detalles técnicos y movimientos de cada jugador.</li>
                <li>Comparte tus jugadas favoritas con amigos y en redes sociales.</li>
            </ol>
        </main>
    );
}
