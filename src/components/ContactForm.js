// src/components/ContactForm.js
import React, { useState, useRef } from 'react';

export default function ContactForm() {
    const [values, setValues] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const successRef = useRef();

    function validate(vals) {
        const e = {};
        if (!vals.name.trim()) e.name = 'El nombre es obligatorio.';
        if (!vals.email.trim()) e.email = 'El correo es obligatorio.';
        else if (!/^\S+@\S+\.\S+$/.test(vals.email)) e.email = 'El correo no tiene un formato válido.';
        if (!vals.message.trim()) e.message = 'El mensaje no puede quedarse vacío.';
        return e;
    }

    const handleSubmit = (ev) => {
        ev.preventDefault();
        const e = validate(values);
        setErrors(e);
        if (Object.keys(e).length === 0) {
            // Simular envío
            setValues({ name: '', email: '', message: '' });
            successRef.current?.focus();
        }
    };

    return (
        <section aria-labelledby="contact-title" className="contact-section">
            <h2 id="contact-title">Contacto</h2>

            <div tabIndex={-1} ref={successRef} aria-live="polite" className="sr-only" />

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="name">Nombre</label>
                    <input id="name" name="name" value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} aria-invalid={errors.name ? 'true' : 'false'} />
                    {errors.name && <p role="alert" className="error">{errors.name}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Correo</label>
                    <input id="email" name="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} aria-invalid={errors.email ? 'true' : 'false'} />
                    {errors.email && <p role="alert" className="error">{errors.email}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="message">Mensaje</label>
                    <textarea id="message" name="message" value={values.message} onChange={(e) => setValues({ ...values, message: e.target.value })} aria-invalid={errors.message ? 'true' : 'false'}></textarea>
                    {errors.message && <p role="alert" className="error">{errors.message}</p>}
                </div>

                <button type="submit" className="primary">Enviar</button>
            </form>
        </section>
    );
}
