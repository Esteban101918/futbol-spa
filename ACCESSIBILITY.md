# Guía de accesibilidad — Fútbol Accesible

## Propósito
Esta SPA está diseñada para ofrecer información sobre partidos de fútbol de forma accesible para todas las personas (lectores de pantalla, navegación por teclado, baja visión).

## Qué se ha implementado
- Landmark semánticos: header, main, nav, footer.
- Saltar al contenido (skip link).
- Foco manejable y visible (outline y box-shadow).
- Hook para focus al cambiar de ruta (useFocusOnMount).
- Imágenes con `alt` descriptivo.
- Enlaces y botones con roles correctos y aria-labels donde procede.
- Formulario accesible con `label` asociados, validación y `role="alert"` para errores.
- Contrastes de color probados manualmente y ajustados.

## Herramientas recomendadas para pruebas
- Lighthouse (Chrome DevTools)
- axe DevTools
- WAVE
- NVDA (Windows) / VoiceOver (macOS)

## Cómo validar
1. Ejecuta `npm start`.
2. Abre DevTools -> Lighthouse -> Accessibility audit.
3. Navega con Tab para asegurarte de que el orden y los focos sean lógicos.
4. Prueba con un lector de pantalla.

![alt text](image.png)