// src/components/SkipLink.js
import React from 'react';

export default function SkipLink() {
    return (
        <a
            href="#maincontent"
            className="skip-link"
            onClick={(e) => {
                // Safari requiere un pequeño retraso para que funcione el focus
                setTimeout(() => {
                    const main = document.getElementById('maincontent');
                    if (main) main.focus();
                }, 0);
            }}
        >
            Saltar al contenido
        </a>
    );
}
