// src/components/Header.js
import React from 'react';
import Nav from './nav';

export default function Header() {
    return (
        <header className="header" role="banner">
            <h1>Partidos de Fútbol Accesibles</h1>
            <p className="lead">
                Explora partidos destacados con una experiencia pensada para todas las personas,
                con diseño accesible y navegación inclusiva.
            </p>
            <Nav />
        </header>
    );
}

