import React, { useState } from 'react';
import { useAuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { usuario, cerrarSesion } = useAuthContext();
  const navigate = useNavigate();

  const tokenActual = localStorage.getItem('authToken');
  const [mostrarToken, setMostrarToken] = useState(false);

  const manejarAgregarProducto = () => {
    navigate('/formulario-producto');
  };

  return (
    <div style={styles.dashboard}>
      <h1 style={styles.titulo}>Panel Administrativo</h1>

      <div style={styles.card}>

        <p style={styles.sesion}>
          <strong>Sesión iniciada como:</strong> {usuario.nombre}
        </p>

        {/* TOKEN */}
        <div style={styles.tokenBox}>
          <strong>Token de autenticación:</strong>
          <br />

          {mostrarToken && <code>{tokenActual}</code>}

          <button
            style={styles.btnSm}
            onClick={() => setMostrarToken(!mostrarToken)}
          >
            {mostrarToken ? "Ocultar" : "Mostrar"}
          </button>
        </div>

        {/* ACCIONES */}
        <div style={{ marginTop: "20px" }}>
          <h3 style={styles.subtitulo}>Acciones</h3>

          <div style={styles.botonesContainer}>
            
            <button
              onClick={manejarAgregarProducto}
              style={styles.btnPrimary}
            >
              ➕ Agregar Producto
            </button>

            <Link to="/productos" style={styles.btnSecondary}>
              📦 Gestionar Productos
            </Link>

          </div>
        </div>

        <hr style={{ margin: "25px 0" }} />

        {/* CERRAR SESIÓN */}
        <button
          onClick={cerrarSesion}
          style={styles.btnLogout}
        >
          🚪 Cerrar sesión
        </button>
      </div>
    </div>
  );
}

/* 🎨 ESTILOS */
const styles = {
  dashboard: {
    padding: "25px",
    minHeight: "70vh",
    background: "#f7ffff",
  },

  titulo: {
    fontSize: "28px",
    color: "#3d3d3d",
    marginBottom: "20px",
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    border: "1px solid #e9f1f2",
  },

  sesion: {
    fontSize: "16px",
    color: "#333",
  },

  tokenBox: {
    background: "#e9f1f2",
    padding: "12px",
    borderRadius: "8px",
    marginTop: "10px",
    fontSize: "14px",
  },

  subtitulo: {
    fontSize: "20px",
    color: "#4ecdc4",
  },

  botonesContainer: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginTop: "10px",
  },

  btnPrimary: {
    padding: "10px 20px",
    background: "#4ecdc4",
    color: "white",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  },

  btnSecondary: {
    padding: "10px 20px",
    background: "#a7ecee",
    color: "#003b46",
    borderRadius: "6px",
    textDecoration: "none",
    display: "inline-block",
  },

  btnLogout: {
    padding: "10px 20px",
    background: "#ff6b6b",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  btnSm: {
    marginTop: "8px",
    padding: "5px 14px",
    border: "none",
    borderRadius: "6px",
    background: "#4ecdc4",
    color: "white",
    cursor: "pointer",
    fontSize: "12px",
  }
};
