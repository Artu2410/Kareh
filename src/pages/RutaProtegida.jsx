import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from "../context/AuthContext";

function RutaProtegida({ children, soloAdmin = false }) {
  const { usuario, cargando } = useAuthContext();
  const location = useLocation();

  if (cargando) {
    return <div>Cargando...</div>;
  }

  // ❌ Si no hay sesión → redirige al login
  // ✔ Mantiene toda la info de la página original
  if (!usuario) {
    return (
      <Navigate
        to="/iniciar-sesion"
        replace
        state={{
          from: location.pathname,   // desde qué ruta vino
          ...location.state          // contiene carrito, producto, etc
        }}
      />
    );
  }

  // ❌ Si no es admin pero la ruta requiere admin → redirige a productos
  if (soloAdmin && usuario.nombre !== "admin") {
    return <Navigate to="/productos" replace />;
  }

  return children;
}

export default RutaProtegida;
