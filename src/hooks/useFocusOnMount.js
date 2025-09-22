// src/hooks/useFocusOnMount.js
import { useEffect } from 'react';

export default function useFocusOnMount(refSelector = 'h1, h2') {
    useEffect(() => {
        // Espera al próximo frame para asegurar que el elemento existe
        requestAnimationFrame(() => {
            const el = document.querySelector(refSelector);
            if (el) {
                el.setAttribute('tabindex', '-1'); // permitir focus programático
                el.focus();
            }
        });
    }, [refSelector]);
}
