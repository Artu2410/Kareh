import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function EliminarProducto() {
  const location = useLocation();
  const navigate = useNavigate();
  const producto = location.state?.producto;

  const [cargando, setCargando] = useState(false);

  const eliminarProducto = async () => {
    if (!producto) return;

    setCargando(true);
    try {
      const respuesta = await fetch(
        `https://68d482e3214be68f8c696ae2.mockapi.io/api/productos/${producto.id}`,
        { method: "DELETE" }
      );

      if (!respuesta.ok) {
        throw new Error("Error al eliminar el producto.");
      }

      alert("Producto eliminado correctamente.");

      navigate("/productos");

      setTimeout(() => {
        window.location.reload();
      }, 100);

    } catch (error) {
      console.error(error.message);
      alert("Hubo un problema al eliminar el producto.");
    } finally {
      setCargando(false);
    }
  };

  const manejarEliminar = () => {
    const confirmar = window.confirm(
      `¿Estás seguro de que deseas eliminar el producto "${producto.nombre}"?\n\nEsta acción no se puede deshacer.`
    );

    if (confirmar) eliminarProducto();
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.titulo}>Eliminar Producto</h2>

      <div style={styles.card}>
        <h3 style={styles.peligro}>
          ¿Estás seguro de que deseas eliminar este producto?
        </h3>

        <div style={styles.datos}>
          <p><strong>Nombre:</strong> {producto.nombre}</p>
          <p><strong>Precio:</strong> ${producto.precio}</p>
          <p><strong>Categoría:</strong> {producto.categoria || "Sin categoría"}</p>
          <p><strong>Descripción:</strong> {producto.descripcion}</p>

          {producto.avatar && (
            <img
              src={producto.avatar}
              alt="Producto a eliminar"
              style={styles.imagen}
            />
          )}
        </div>

        <p style={styles.advertencia}>
          Esta acción no se puede deshacer. El producto será eliminado permanentemente.
        </p>
      </div>

      <div style={styles.botones}>
        <button
          onClick={manejarEliminar}
          disabled={cargando}
          style={{
            ...styles.btnEliminar,
            backgroundColor: cargando ? "#ffb3b3" : "#ff6b6b",
            cursor: cargando ? "not-allowed" : "pointer"
          }}
        >
          {cargando ? "Eliminando..." : "Sí, Eliminar"}
        </button>

        <button
          onClick={() => navigate("/productos")}
          disabled={cargando}
          style={{
            ...styles.btnCancelar,
            backgroundColor: cargando ? "#cce5e8" : "#a7ecee"
          }}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}

export default EliminarProducto;

/* 🎨 ESTILOS */
const styles = {
  wrapper: {
    maxWidth: "520px",
    margin: "40px auto",
    padding: "20px",
    textAlign: "center",
    background: "#f7ffff",
  },

  titulo: {
    color: "#4ecdc4",
    fontSize: "26px",
    marginBottom: "20px",
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "14px",
    border: "1px solid #e0f4f5",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    marginBottom: "30px",
  },

  peligro: {
    color: "#ff6b6b",
    marginBottom: "15px",
  },

  datos: {
    textAlign: "left",
    margin: "20px 0",
    color: "#333",
    fontSize: "15px",
    lineHeight: "1.6",
  },

  advertencia: {
    color: "#666",
    fontStyle: "italic",
    marginTop: "10px",
  },

  imagen: {
    maxWidth: "220px",
    marginTop: "15px",
    borderRadius: "8px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  },

  botones: {
    display: "flex",
    gap: "18px",
    justifyContent: "center",
  },

  btnEliminar: {
    padding: "12px 24px",
    border: "none",
    borderRadius: "6px",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
  },

  btnCancelar: {
    padding: "12px 24px",
    border: "none",
    borderRadius: "6px",
    color: "#003b46",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
