import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext';

function FormularioProducto() {
  const navigate = useNavigate();
  const location = useLocation();
  const { agregarProducto, editarProducto, validar } = useProducts();

  const productoRecibido = location.state?.producto;
  const modo = productoRecibido ? "editar" : "agregar";

  const [producto, setProducto] = useState({
    id: '',
    nombre: '',
    precio: '',
    descripcion: '',
    categoria: '',
    avatar: ''
  });

  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (modo === "editar" && productoRecibido) {
      setProducto({
        id: productoRecibido.id,
        nombre: productoRecibido.nombre,
        precio: productoRecibido.precio,
        descripcion: productoRecibido.descripcion,
        categoria: productoRecibido.categoria,
        avatar: productoRecibido.avatar
      });
    }
  }, [modo, productoRecibido]);

  const manejarCambio = (e) => {
    const { name, value } = e.target;

    if (name === "descripcion" && value.length > 200) return;

    setProducto(prev => ({ ...prev, [name]: value }));

    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validarFormulario = () => {
    const resultado = validar(producto);
    setErrores(resultado.errores);
    return resultado.esValido;
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    setCargando(true);

    try {
      const prodEnviar = { ...producto };

      if (modo === "agregar") {
        const nuevo = await agregarProducto(prodEnviar);
        alert(`Producto "${nuevo.nombre}" agregado correctamente`);

        navigate("/productos");

      } else {
        await editarProducto(prodEnviar);
        alert("Producto actualizado correctamente");
        navigate("/productos");
      }

    } catch (error) {
      alert("Error al guardar el producto");
    } finally {
      setCargando(false);
    }
  };

  const cancelarEdicion = () => {
    if (modo === "editar") navigate("/productos");
  };

  return (
    <form onSubmit={manejarEnvio} style={styles.form}>
      <h2 style={styles.titulo}>{modo === "editar" ? "Editar Producto" : "Agregar Producto"}</h2>

      {modo === "editar" && (
        <p style={styles.subtitulo}>Editando: <b>{producto.nombre}</b></p>
      )}

      {/* Campo Nombre */}
      <div style={styles.campo}>
        <label style={styles.label}>Nombre *</label>
        <input
          name="nombre"
          value={producto.nombre}
          onChange={manejarCambio}
          disabled={cargando}
          style={{ ...styles.input, borderColor: errores.nombre ? "#ff6b6b" : "#cfeeee" }}
          placeholder="Nombre del producto"
        />
        {errores.nombre && <p style={styles.error}>{errores.nombre}</p>}
      </div>

      {/* Campo Precio */}
      <div style={styles.campo}>
        <label style={styles.label}>Precio *</label>
        <input
          name="precio"
          value={producto.precio}
          onChange={manejarCambio}
          disabled={cargando}
          style={{ ...styles.input, borderColor: errores.precio ? "#ff6b6b" : "#cfeeee" }}
          placeholder="Ej: 40000"
        />
        <span style={styles.info}>Formato argentino, sin decimales.</span>
        {errores.precio && <p style={styles.error}>{errores.precio}</p>}
      </div>

      {/* Categoría */}
      <div style={styles.campo}>
        <label style={styles.label}>Categoría</label>
        <input
          name="categoria"
          value={producto.categoria}
          onChange={manejarCambio}
          disabled={cargando}
          style={styles.input}
          placeholder="Electrónica, rehabilitación, etc."
        />
      </div>

      {/* Imagen URL */}
      <div style={styles.campo}>
        <label style={styles.label}>Imagen (URL)</label>
        <input
          name="avatar"
          value={producto.avatar}
          onChange={manejarCambio}
          disabled={cargando}
          style={styles.input}
          placeholder="https://imagen.com/foto.jpg"
        />
      </div>

      {/* Vista previa */}
      {producto.avatar && (
        <img
          src={producto.avatar}
          alt="Vista previa"
          style={styles.preview}
        />
      )}

      {/* Descripción */}
      <div style={styles.campo}>
        <label style={styles.label}>Descripción *</label>
        <textarea
          name="descripcion"
          value={producto.descripcion}
          onChange={manejarCambio}
          disabled={cargando}
          style={{
            ...styles.textarea,
            borderColor: errores.descripcion ? "#ff6b6b" : "#cfeeee"
          }}
          placeholder="Ingrese una descripción (máximo 200 caracteres)"
        />
        <span style={styles.info}>{producto.descripcion.length}/200</span>
        {errores.descripcion && <p style={styles.error}>{errores.descripcion}</p>}
      </div>

      {/* Botones */}
      <div style={styles.botones}>
        <button
          type="submit"
          disabled={cargando}
          style={styles.btnPrimario}
        >
          {cargando
            ? (modo === "editar" ? "Actualizando..." : "Agregando...")
            : (modo === "editar" ? "Guardar cambios" : "Agregar producto")}
        </button>

        {modo === "editar" && (
          <button type="button" onClick={cancelarEdicion} style={styles.btnSecundario}>
            Cancelar
          </button>
        )}
      </div>

      <p style={styles.requerido}>(* Campos obligatorios)</p>
    </form>
  );
}

export default FormularioProducto;

/* 🎨 ESTILOS KAREH */
const styles = {
  form: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "25px",
    background: "#f7ffff",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
  },
  titulo: {
    textAlign: "center",
    fontSize: "26px",
    color: "#4ecdc4",
    marginBottom: "10px"
  },
  subtitulo: {
    textAlign: "center",
    color: "#555",
    marginBottom: "20px"
  },
  campo: { marginBottom: "15px" },
  label: {
    fontWeight: "bold",
    marginBottom: "6px",
    display: "block",
    color: "#333"
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #cfeeee",
    background: "#ffffff",
    fontSize: "15px"
  },
  textarea: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #cfeeee",
    fontSize: "15px",
    resize: "vertical",
    minHeight: "90px"
  },
  preview: {
    maxWidth: "180px",
    margin: "10px auto",
    display: "block",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.15)"
  },
  info: { fontSize: "12px", color: "#666" },
  error: { color: "#ff6b6b", fontSize: "14px" },
  botones: {
    display: "flex",
    gap: "10px",
    marginTop: "20px"
  },
  btnPrimario: {
    flex: 1,
    padding: "12px",
    backgroundColor: "#4ecdc4",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer"
  },
  btnSecundario: {
    flex: 1,
    padding: "12px",
    backgroundColor: "#c4dfe6",
    border: "none",
    color: "#033e3e",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px"
  },
  requerido: {
    marginTop: "10px",
    textAlign: "center",
    fontSize: "14px",
    color: "#666"
  }
};
