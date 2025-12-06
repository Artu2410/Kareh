import { Link, useParams, useLocation } from "react-router-dom";

const ProductoDetalle = () => {
  const { id } = useParams();
  const location = useLocation();

  // Producto recibido desde navegación
  const producto = location.state?.producto;

  // Manejo si NO viene producto (si entran directo por URL)
  if (!producto) {
    return (
      <div className="container-md py-4">
        <div className="alert alert-warning text-center p-4 shadow-sm">
          <h4 className="mb-2">Producto no encontrado</h4>
          <p>No se pudo cargar la información del producto.</p>

          <Link to="/productos" className="btn btn-primary mt-3">
            Volver a Productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-md py-4">
      <h2 className="mb-4 text-center">Detalles del Producto</h2>

      <div className="row align-items-start g-4 mb-4">
        
        {/* Imagen */}
        <div className="col-md-6 text-center">
          <div className="card border-0 shadow-sm rounded">
            <div className="card-body">
              <img
                src={producto.avatar}
                alt={producto.nombre}
                className="img-fluid rounded w-75"
              />
            </div>
          </div>
        </div>

        {/* Información */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded">
            <div className="card-body p-3">

              <h3 className="text-primary mb-3">{producto.nombre}</h3>

              <p className="mb-3">
                <strong>Descripción:</strong>
                <br />
                {producto.descripcion}
              </p>

              <p className="mb-3">
                <strong>Categoría:</strong>
                <span className="badge bg-secondary ms-2">
                  {producto.categoria}
                </span>
              </p>

              <p className="mb-3">
                <strong>Precio:</strong>
                <br />
                <span className="text-success fw-bold" style={{ fontSize: "1.4rem" }}>
                  ${Number(producto.precio).toFixed(2)}
                </span>
              </p>

            </div>
          </div>
        </div>
      </div>

      {/* Botón Volver */}
      <div className="text-center mt-4">
        <Link to="/productos" className="btn btn-secondary w-50">
          Volver a Productos
        </Link>
      </div>
    </div>
  );
};

export default ProductoDetalle;
