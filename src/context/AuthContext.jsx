import React, { createContext, useContext, useState, useEffect } from "react";

// Crear el contexto de autenticación
export const AuthContext = createContext();

// Proveedor de autenticación
export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Recuperar al cliente al cargar la aplicación
  useEffect(() => {
    // Solo recuerda nombre y correo para la compra; no es un inicio de sesión con permisos.
    localStorage.removeItem("authToken"); // resto del panel de administrador eliminado
    const nombre = localStorage.getItem("clienteNombre");

    if (nombre) {
      setUsuario({ nombre, email: localStorage.getItem("authEmail") || "" });
    }

    setCargando(false);
  }, []);

  // Función para iniciar sesión
  const iniciarSesion = (username, emailIngresado) => {
    localStorage.setItem("clienteNombre", username);
    localStorage.setItem("authEmail", emailIngresado);

    setUsuario({
      nombre: username,
      email: emailIngresado || "",
    });
  };

  // Función para cerrar sesión
  const cerrarSesion = () => {
    localStorage.removeItem("clienteNombre");
    localStorage.removeItem("authEmail");
    setUsuario(null);
  };

  const value = {
    usuario,
    iniciarSesion,
    cerrarSesion,
    isAuthenticated: Boolean(usuario),
    cargando,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado
export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext debe usarse dentro de AuthProvider");
  }
  return context;
}
