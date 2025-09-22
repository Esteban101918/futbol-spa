// src/components/Nav.js
import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Nav() {
    return (
        <nav aria-label="Navegación principal" className="main-nav">
            <ul>
                <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Partidos</NavLink></li>
                <li><NavLink to="/accesibilidad" className={({ isActive }) => isActive ? 'active' : ''}>momentos</NavLink></li>
                <li><NavLink to="/contacto" className={({ isActive }) => isActive ? 'active' : ''}>Contacto</NavLink></li>
            </ul>
        </nav>
    );
}
