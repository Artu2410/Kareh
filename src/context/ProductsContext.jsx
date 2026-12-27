import React, { createContext, useContext } from 'react';
import productos from '../data/productos.json';

export const ProductsContext = createContext();

// El catálogo se publica con la tienda. Antes venía de una API pública sin contraseña,
// donde cualquiera podía cambiar productos y precios. Para editarlo, modifica productos.json.
const catalogo = { productos, cargando: false, error: null };

export const ProductsProvider = ({ children }) => (
  <ProductsContext.Provider value={catalogo}>{children}</ProductsContext.Provider>
);

// Hook personalizado para el contexto
export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts debe ser usado dentro de un ProductsProvider');
  }
  return context;
};
