import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const services = [
  {
    icon: "🦴",
    title: "Kinesiología Traumatológica",
    description:
      "Rehabilitación funcional avanzada para lesiones deportivas, post-quirúrgicas y articulares. Recuperación total de movilidad y fuerza.",
  },
  {
    icon: "🫁",
    title: "Rehabilitación Respiratoria",
    description:
      "Programas personalizados para optimizar la función pulmonar, reducir la disnea y mejorar la calidad de vida.",
  },
  {
    icon: "⚡",
    title: "Alquiler de Magnetoterapia y TENS",
    description:
      "Equipos profesionales de Magnetoterapia y TENS para tratamientos efectivos del dolor y la inflamación en tu hogar.",
  },
  {
    icon: "🦼",
    title: "Alquiler de Equipos Ortopédicos",
    description:
      "Sillas de ruedas, andadores y muletas disponibles para alquiler inmediato. Movilidad segura y accesible.",
  },
];

export default function Servicios() {
  const navigate = useNavigate();

  return (
    <section className="container py-5 my-5">

      {/* Título principal */}
      <div className="text-center mb-5">
        <h2 className="display-4 fw-bold text-brand-secondary">
          🤝 Nuestro Centro de Rehabilitación
        </h2>
        <p className="lead text-gray-700 mt-3">
          Terapias especializadas, alquiler de equipos y productos diseñados para una recuperación segura y efectiva.
        </p>
      </div>

      {/* Tarjetas de servicios */}
      <div className="row g-4 justify-content-center">
        {services.map((service, index) => (
          <div key={index} className="col-12 col-md-6">
            <div
              className="card h-100 p-4 rounded-xl shadow-lg border-0 transition-all"
              style={{
                backgroundColor: "#ffffff",
                borderLeft: "6px solid var(--color-turquesa-suave)",
              }}
            >
              <div className="card-body d-flex flex-column">

                {/* Icono y título */}
                <div className="d-flex align-items-center mb-3">
                  <span className="fs-1 me-3">{service.icon}</span>
                  <h3 className="h5 fw-bold text-brand-secondary mb-0">
                    {service.title}
                  </h3>
                </div>

                {/* Descripción */}
                <p className="text-gray-700 flex-grow-1">
                  {service.description}
                </p>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA inferior */}
      <div className="text-center mt-5 pt-4">
        <p className="lead text-gray-900 mb-4">
          ¿Necesitás una consulta o un presupuesto de alquiler? Estamos para ayudarte.
        </p>

        <button
          className="btn bg-brand-primary btn-lg fw-bold shadow-md px-4 py-2"
          onClick={() => navigate("/contacto")}
        >
          Solicitar cita o presupuesto
        </button>
      </div>
    </section>
  );
}
