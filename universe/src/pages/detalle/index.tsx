import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import type { Producto } from '../../services/ecommerce/productos.services';
import { productosService } from '../../services/ecommerce/productos.services';

export default function Detalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState<Producto | null>(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        setLoading(true);
        if (id) {
          const productoData = await productosService.obtenerProductoPorId(parseInt(id));
          setProducto(productoData);
        }
      } catch (error) {
        console.error('Error al obtener producto:', error);
        setProducto(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProducto();
  }, [id]);

  const handleImageError = () => {
    setImageError(true);
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-2">Cargando producto...</p>
        </div>
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          Producto no encontrado
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <button className="btn btn-outline-primary mb-4" onClick={() => navigate('/')}>
        ← Volver
      </button>

      <div className="row">
        <div className="col-lg-6">
          <div style={{ height: '400px', overflow: 'hidden', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
            {!imageError && producto.imagen ? (
              <img
                src={producto.imagen}
                alt={producto.nombre}
                style={{ height: '100%', objectFit: 'cover', width: '100%' }}
                onError={handleImageError}
              />
            ) : (
              <div className="d-flex align-items-center justify-content-center h-100 bg-light">
                <span className="text-muted">Sin imagen</span>
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-6">
          <h1 className="mb-3">{producto.nombre}</h1>

          <div className="mb-3">
            <span className="badge bg-info text-capitalize me-2">{producto.categoria || 'Sin categoría'}</span>
            <span className={`badge ${producto.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
              {producto.stock > 0 ? `${producto.stock} en stock` : 'Agotado'}
            </span>
          </div>

          <p className="text-muted fs-5">{producto.descripcion}</p>

          <div className="mt-4 mb-4">
            <h2 className="text-primary">${producto.precio.toFixed(2)}</h2>
          </div>

          <button
            className="btn btn-primary btn-lg w-100"
            disabled={producto.stock === 0}
          >
            {producto.stock > 0 ? 'Agregar al carrito' : 'Agotado'}
          </button>
        </div>
      </div>
    </div>
  );
}
