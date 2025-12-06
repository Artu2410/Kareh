import React from "react";
import { useNavigate } from "react-router-dom";
import { useCartContext } from "../context/CartContext";

export default function CarritoCompras() {
  const { carrito, vaciarCarrito, agregarCantidad, quitarCantidad, total } =
    useCartContext();

  const navigate = useNavigate();

  const irAPagar = () => {
    navigate("/pagar", { state: { carrito } });
  };

  if (carrito.length === 0) {
    return (
      <div style={styles.container}>
        <h2>Carrito de Compras</h2>
        <p>El carrito está vacío</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Carrito de Compras</h2>
      <hr />

      {carrito.map((item) => (
        <div key={item.id} style={styles.item}>
          <div>
            <strong>{item.nombre}</strong>
            <br />
            Precio: ${Number(item.precio).toFixed(2)}
          </div>

          <div style={styles.controls}>
            <button style={styles.btn} onClick={() => quitarCantidad(item.id)}>
              -
            </button>
            <span style={styles.cantidad}>{item.cantidad || 1}</span>
            <button style={styles.btn} onClick={() => agregarCantidad(item.id)}>
              +
            </button>
          </div>
        </div>
      ))}

      <hr />
      <div style={styles.total}>
        <strong>Total:</strong> ${Number(total).toFixed(2)}
      </div>

      <div style={styles.buttons}>
        <button style={styles.btnVaciar} onClick={vaciarCarrito}>
          Vaciar Carrito
        </button>

        <button style={styles.btnPagar} onClick={irAPagar}>
          Pagar
        </button>
      </div>
    </div>
  );
}

// ==========================
//   ESTILOS EN JS
// ==========================
const styles = {
  container: {
    padding: "20px",
    maxWidth: "500px",
    margin: "0 auto",
    textAlign: "center",
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    margin: "10px 0",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },

  controls: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  cantidad: {
    padding: "4px 10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },

  btn: {
    padding: "6px 12px",
    borderRadius: "5px",
    border: "none",
    background: "#ccc",
    cursor: "pointer",
  },

  total: {
    fontSize: "18px",
    margin: "15px 0",
  },

  buttons: {
    display: "flex",
    justifyContent: "space-between",
  },

  btnVaciar: {
    background: "#d9534f",
    color: "white",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    border: "none",
  },

  btnPagar: {
    background: "#5cb85c",
    color: "white",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    border: "none",
  },
};
