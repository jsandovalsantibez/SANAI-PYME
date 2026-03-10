import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'

const collectionItems = [
  {
    id: '01',
    title: 'Regalo Express',
    text: 'Selecciones listas para envio inmediato, con foco en frescura y duracion.',
    cta: 'Solicitar pedido',
  },
  {
    id: '02',
    title: 'Momentos Romanticos',
    text: 'Paletas blush y vino con empaques premium para aniversarios y sorpresas.',
    cta: 'Ver opciones',
  },
  {
    id: '03',
    title: 'Linea Corporativa',
    text: 'Disenos sobrios para recepciones, directorios y eventos de empresas.',
    cta: 'Pedir cotizacion',
  },
  {
    id: '04',
    title: 'Bodas Boutique',
    text: 'Arreglos para ceremonia, mesa principal y souvenirs personalizados.',
    cta: 'Reservar fecha',
  },
  {
    id: '05',
    title: 'Suscripcion Semanal',
    text: 'Recibe flores nuevas para oficina u hogar con curaduria mensual.',
    cta: 'Unirme',
  },
  {
    id: '06',
    title: 'Diseno a Medida',
    text: 'Composicion floral por encargo segun tono, formato y mensaje.',
    cta: 'Personalizar',
  },
]

const steps = [
  { title: '1. Seleccion', text: 'Nos compartes ocasion, presupuesto y rango de entrega.' },
  { title: '2. Propuesta visual', text: 'Enviamos recomendacion de estilo con alternativas.' },
  { title: '3. Confirmacion', text: 'Validamos pago, tarjeta personalizada y despacho.' },
  { title: '4. Entrega y seguimiento', text: 'Despacho puntual con aviso por WhatsApp.' },
]

const metrics = [
  { value: '+1.250', text: 'entregas locales realizadas durante el ultimo ano.' },
  { value: '96%', text: 'clientes que repiten compra en menos de 3 meses.' },
  { value: '4.9/5', text: 'promedio de satisfaccion en pedidos express y eventos.' },
]

export function HomePage() {
  useEffect(() => {
    document.title = 'Floreria Cascada | Inicio'
  }, [])

  return (
    <>
      <section className="hero container">
        <Reveal className="hero-copy">
          <p className="eyebrow">PYME FLORAL | ENTREGA EN 90 MIN</p>
          <h1>
            Una vitrina floral en formato <em>cascada</em> para enamorar a primera vista.
          </h1>
          <p>
            Disenamos arreglos frescos con estilo editorial y atencion artesanal para regalos,
            aniversarios y eventos corporativos.
          </p>
          <div className="cta-group">
            <a className="btn" href="#colecciones">
              Ver catalogo
            </a>
            <Link className="btn btn-ghost" to="/contacto">
              Agendar asesoria
            </Link>
          </div>
          <ul className="hero-highlights">
            <li>Ramos premium desde $29.990</li>
            <li>Entrega local y retiro en tienda</li>
            <li>Personalizacion con tarjeta y empaque</li>
          </ul>
        </Reveal>

        <div className="cascade-stack">
          <Reveal className="cascade-card card-a" delay={50}>
            <h3>Ramo Aurora</h3>
            <p>Rosas inglesas + eucalipto</p>
            <strong>$44.990</strong>
          </Reveal>
          <Reveal className="cascade-card card-b" delay={100}>
            <h3>Box Jardin</h3>
            <p>Peonias, lisianthus y follaje</p>
            <strong>$52.990</strong>
          </Reveal>
          <Reveal className="cascade-card card-c" delay={150}>
            <h3>Linea Minimal</h3>
            <p>Tulipanes de temporada</p>
            <strong>$38.990</strong>
          </Reveal>
          <Reveal className="cascade-card card-d" delay={200}>
            <h3>Evento Signature</h3>
            <p>Setup floral para marcas y bodas</p>
            <strong>Desde $189.990</strong>
          </Reveal>
        </div>
      </section>

      <section id="colecciones" className="collection-section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">COLECCIONES DESTACADAS</p>
            <h2>Composiciones que guian la mirada en flujo cascada.</h2>
          </Reveal>

          <div className="masonry">
            {collectionItems.map((item, index) => (
              <Reveal className="masonry-card" key={item.id} delay={index * 40}>
                <span>{item.id}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link to="/contacto">{item.cta}</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experiencia" className="experience-section">
        <div className="container split-grid">
          <Reveal>
            <p className="eyebrow">EXPERIENCIA DE CLIENTE</p>
            <h2>Un flujo simple para una compra memorable.</h2>
            <p className="muted">
              Pensado para pymes: rapido, claro y con seguimiento humano en cada etapa del pedido.
            </p>
          </Reveal>

          <div className="steps">
            {steps.map((step, index) => (
              <Reveal className="step" key={step.title} delay={index * 40}>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="metrics-section">
        <div className="container metrics-grid">
          {metrics.map((metric, index) => (
            <Reveal className="metric" key={metric.value} delay={index * 70}>
              <strong>{metric.value}</strong>
              <p>{metric.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
