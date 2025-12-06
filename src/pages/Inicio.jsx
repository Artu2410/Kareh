import React from "react";
import { Link } from "react-router-dom";

export default function Inicio() {
  return (
    <div className="container-fluid p-0">

      <section
        className="position-relative overflow-hidden"
        style={{ height: "75vh", backgroundColor: "#ADE8E6" }}
      >
        <img
          src="/imagen/rehab1.png"
          alt="Rehabilitación"
          className="w-100 h-100"
          style={{
            objectFit: "cover",
            filter: "brightness(75%)"
          }}
        />

        {/* TEXTOS SOBRE LA IMAGEN */}
        <div
          className="position-absolute top-50 start-50 translate-middle text-center text-white"
          style={{ width: "90%", maxWidth: "800px" }}
        >
          <h1
            className="fw-bold"
            style={{
              fontSize: "3rem",
              textShadow: "0 3px 6px rgba(0,0,0,0.45)"
            }}
          >
            Recuperación a tu Ritmo
          </h1>

          <p
            className="lead"
            style={{
              fontSize: "1.3rem",
              textShadow: "0 2px 5px rgba(0,0,0,0.45)"
            }}
          >
            Equipos y productos de rehabilitación con calidad profesional.
          </p>

          <Link
            to="/productos"
            className="btn mt-3 px-4 py-2 shadow"
            style={{
              backgroundColor: "#2EC4B6",
              color: "white",
              borderRadius: "8px",
              fontWeight: "bold"
            }}
          >
            Ver Productos
          </Link>
        </div>
      </section>

      {/* ---------------- SECCIÓN VALORES ---------------- */}
      <section className="py-5" style={{ backgroundColor: "#F7FDFC" }}>
        <div className="container text-center">

          <h2 className="fw-bold mb-4" style={{ color: "#2EC4B6" }}>
            Rehabilitación con Cercanía
          </h2>

          <p className="fs-5 text-muted mx-auto" style={{ maxWidth: "750px", color: "#6C757D" }}>
            En <strong>Kareh</strong> ofrecemos una experiencia humana y profesional,
            con productos diseñados para tu bienestar.
          </p>

          <div className="row mt-5 g-4">
            {[
              { icon: "🧡", titulo: "Calidez Humana" },
              { icon: "💪", titulo: "Profesionales Expertos" },
              { icon: "🛠️", titulo: "Equipamiento Seguro" },
            ].map((item, i) => (
              <div key={i} className="col-12 col-md-4">
                <div
                  className="p-4 h-100 shadow-sm rounded"
                  style={{
                    backgroundColor: "white",
                    transition: "0.3s ease",
                    borderLeft: "6px solid #2EC4B6"
                  }}
                >
                  <p style={{ fontSize: "3rem", margin: 0 }}>{item.icon}</p>
                  <h5 className="mt-3 fw-bold">{item.titulo}</h5>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ---------------- CTA FINAL ---------------- */}
      <section
        className="text-white text-center py-5"
        style={{ backgroundColor: "#2EC4B6" }}
      >
        <div className="container">
          <h2 className="fw-bold mb-3">¿Necesitás productos de rehabilitación?</h2>
          <p className="lead">Explorá nuestro catálogo de ortopedia y kinesiología.</p>

          <Link
            to="/productos"
            className="btn px-4 py-2 mt-3 shadow-sm"
            style={{
              backgroundColor: "white",
              color: "#2EC4B6",
              borderRadius: "8px",
              fontWeight: "bold"
            }}
          >
            Ver Catálogo
          </Link>
        </div>
      </section>

    </div>
  );
}
