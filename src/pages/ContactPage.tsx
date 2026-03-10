import { useEffect, useState, type FormEvent } from 'react'
import { Reveal } from '../components/Reveal'

type Feedback = {
  text: string
  kind: 'success' | 'error'
}

export function ContactPage() {
  const [feedback, setFeedback] = useState<Feedback | null>(null)

  useEffect(() => {
    document.title = 'Floreria Cascada | Contacto'
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      setFeedback({
        text: 'Completa todos los campos obligatorios antes de enviar.',
        kind: 'error',
      })
      form.reportValidity()
      return
    }

    setFeedback({
      text: 'Solicitud enviada. Te responderemos en menos de 30 minutos.',
      kind: 'success',
    })
    form.reset()
  }

  return (
    <>
      <section className="contact-hero container">
        <Reveal>
          <p className="eyebrow">HABLEMOS DE TU IDEA</p>
          <h1>Contacto directo con nuestro equipo floral.</h1>
          <p>
            Respondemos en menos de 30 minutos en horario comercial. Tambien puedes coordinar
            entregas para el mismo dia.
          </p>
        </Reveal>
      </section>

      <section className="contact-layout container">
        <Reveal className="contact-card">
          <h2>Enviar mensaje</h2>
          <form onSubmit={handleSubmit} noValidate>
            <label>
              Nombre
              <input type="text" name="name" placeholder="Tu nombre" required />
            </label>
            <label>
              Correo
              <input type="email" name="email" placeholder="nombre@correo.com" required />
            </label>
            <label>
              Telefono
              <input type="tel" name="phone" placeholder="+56 9 1234 5678" required />
            </label>
            <label>
              Tipo de solicitud
              <select name="requestType" defaultValue="" required>
                <option value="" disabled>
                  Selecciona una opcion
                </option>
                <option value="pedido">Pedido express</option>
                <option value="evento">Evento o boda</option>
                <option value="corporativo">Servicio corporativo</option>
                <option value="suscripcion">Suscripcion floral</option>
              </select>
            </label>
            <label>
              Mensaje
              <textarea name="message" rows={5} placeholder="Cuentanos que necesitas..." required />
            </label>
            <button className="btn" type="submit">
              Enviar solicitud
            </button>
            <p className={`form-feedback${feedback ? ` ${feedback.kind}` : ''}`}>
              {feedback?.text ?? ''}
            </p>
          </form>
        </Reveal>

        <div className="info-column">
          <Reveal className="contact-card" delay={60}>
            <h3>Atencion directa</h3>
            <ul className="info-list">
              <li>
                <strong>Telefono:</strong> +56 2 2788 4100
              </li>
              <li>
                <strong>WhatsApp:</strong> +56 9 7788 4100
              </li>
              <li>
                <strong>Correo:</strong> hola@floreriacascada.cl
              </li>
              <li>
                <strong>Direccion:</strong> Av. El Rosal 221, San Miguel
              </li>
            </ul>
          </Reveal>

          <Reveal className="contact-card" delay={110}>
            <h3>Horarios</h3>
            <ul className="info-list">
              <li>Lunes a Viernes: 09:00 - 20:00</li>
              <li>Sabado: 09:00 - 17:00</li>
              <li>Domingo: Cerrado</li>
              <li>Entregas express: Hasta 19:00</li>
            </ul>
          </Reveal>

          <Reveal className="contact-card" delay={160}>
            <h3>Preguntas frecuentes</h3>
            <ul className="faq-list">
              <li>
                <strong>Cuanto tarda un pedido express?</strong>
                <p>Entre 60 y 90 minutos dentro del radio urbano.</p>
              </li>
              <li>
                <strong>Trabajan para empresas?</strong>
                <p>Si, tenemos planes mensuales para oficinas y eventos.</p>
              </li>
              <li>
                <strong>Puedo personalizar el empaque?</strong>
                <p>Si, agregamos tarjeta, color de cinta y nota especial.</p>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  )
}
