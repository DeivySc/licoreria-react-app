import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button'; // Asegúrate de importar el botón
import { fetchInventoryData } from '../api/inventoryApi';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProductDetails = async () => {
      try {
        setLoading(true);
        const data = await fetchInventoryData();
        const foundProduct = data.find(p => p.id === productId); 
        
        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError("Producto no encontrado.");
        }
      } catch (err) {
        setError("Error al cargar los detalles del producto.");
      } finally {
        setLoading(false);
      }
    };
    getProductDetails();
  }, [productId]);

  const getStatusInfo = (stock) => {
    if (stock === 0) {
      return { text: 'Out of stock', variant: 'error' };
    } else if (stock <= 10) {
      return { text: 'Low stock', variant: 'warning' };
    } else {
      return { text: 'In-stock', variant: 'success' };
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-lg font-medium">Cargando detalles del producto...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-lg font-medium text-red-600">{error}</div>;
  }
  if (!product) {
    return null;
  }

  const statusInfo = getStatusInfo(product.stock);

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-gray-100 min-h-screen">
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">{product.name}</h1>
        <div className="flex gap-2">
          <Button variant="secondary">Editar</Button>
          <Button variant="secondary">Descargar</Button>
        </div>
      </header>

      <Card>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Columna Izquierda: Detalles del producto */}
          <div className="flex-1 space-y-4">
            <h2 className="text-xl font-semibold border-b pb-2">Detalles Principales</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <p><strong>ID del Producto:</strong> {product.id}</p>
              <p><strong>Categoría:</strong> {product.category}</p>
              <p><strong>Marca:</strong> {product.brand}</p>
              <p><strong>Precio:</strong> C$ {product.price.toFixed(2)}</p>
              <p><strong>Estado:</strong> <Badge variant={statusInfo.variant}>{statusInfo.text}</Badge></p>
              <p><strong>Fecha de Vencimiento:</strong> {product.expiryDate || 'N/A'}</p>
              <p><strong>Valor Umbral:</strong> {product.thresholdValue}</p>
            </div>
            
            <h2 className="text-xl font-semibold border-b pb-2 mt-6">Detalles del Proveedor</h2>
            <p><strong>Nombre del Proveedor:</strong> {product.supplierName}</p>
            <p><strong>Contacto:</strong> {product.supplierContact}</p>
            <p><strong>Descripción:</strong> {product.description}</p>
          </div>

          {/* Columna Derecha: Imagen y resumen de stock */}
          <div className="flex-1 flex flex-col items-center space-y-4">
            <img src={product.image} alt={product.name} className="w-64 h-64 object-contain rounded-lg shadow-md" />
            
            <div className="w-full text-right bg-gray-50 p-4 rounded-md shadow-inner">
              <h3 className="font-semibold mb-2">Resumen de Stock</h3>
              <p><strong>Stock Inicial:</strong> {product.openingStock}</p>
              <p><strong>Stock Restante:</strong> {product.remainingStock}</p>
              <p><strong>En Camino:</strong> {product.onTheWay}</p>
              <p><strong>Valor Umbral:</strong> {product.thresholdValue}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProductDetailPage;