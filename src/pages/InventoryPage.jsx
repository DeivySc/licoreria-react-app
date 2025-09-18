import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { FiSearch } from 'react-icons/fi';
import { Link } from 'react-router-dom';

// Importamos la función que simula la API
import { fetchInventoryData } from '../api/inventoryApi';
import { Modal } from '../components/ui/Modal';
import { Select } from '../components/ui/Select';

const InventoryPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newProductImageUrl, setNewProductImageUrl] = useState('');

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchInventoryData();
        setProducts(data);
        setError(null);
      } catch (err) {
        setError("No se pudieron cargar los productos.");
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  const getStatusInfo = (stock) => {
    if (stock === 0) {
      return { text: 'Out of stock', variant: 'error' };
    } else if (stock <= 10) { // Umbral de stock bajo
      return { text: 'Low stock', variant: 'warning' };
    } else {
      return { text: 'In-stock', variant: 'success' };
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-lg font-medium">Cargando inventario...</div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-lg font-medium text-red-600">{error}</div>
    );
  }

  const handleAddProductClick = () => {
    setIsModalOpen(true);
  };

  const handleImageUrlChange = (e) => {
    setNewProductImageUrl(e.target.value);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  if (loading) {
    return (
      <div className="p-8 text-center text-lg font-medium">Cargando inventario...</div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-lg font-medium text-red-600">{error}</div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-gray-100 min-h-screen">
      {/* 1. Barra de búsqueda y título */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl sm:text-3xl font-bold">Inventario de Licores</h1>
        <div className="w-full sm:w-1/2 md:w-1/3">
          <Input icon={FiSearch} placeholder="Buscar licor, marca, proveedor" />
        </div>
      </header>

      {/* 2. Sección de tarjetas (se mantiene igual) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card>
          <h3 className="text-base md:text-lg font-medium text-gray-500">Categorías</h3>
          <p className="text-2xl md:text-3xl font-bold mt-2">14</p>
        </Card>
        <Card>
          <h3 className="text-base md:text-lg font-medium text-gray-500">Productos Totales</h3>
          <p className="text-2xl md:text-3xl font-bold mt-2">{products.length}</p>
        </Card>
        <Card>
          <h3 className="text-base md:text-lg font-medium text-gray-500">Más Vendidos</h3>
          <p className="text-2xl md:text-3xl font-bold mt-2">Whisky</p>
        </Card>
        <Card>
          <h3 className="text-base md:text-lg font-medium text-gray-500">Bajo Stock</h3>
          <p className="text-2xl md:text-3xl font-bold mt-2">{products.filter(p => p.stock < 10 && p.stock > 0).length}</p>
        </Card>
      </section>

      {/* 3. Tabla con detalles del producto */}
      <Card>
        <header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center mb-4">
          <h2 className="text-lg md:text-xl font-bold">Licores</h2>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" onClick={handleAddProductClick}>Añadir</Button>
            <Button variant="secondary">Filtros</Button>
            <Button variant="secondary">Descargar todo</Button>
          </div>
        </header>
        <div className="overflow-x-auto mt-4 md:mt-6">
          <table className="min-w-full table-auto text-sm text-gray-600">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-lg">Producto</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Marca</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-lg">Estado</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products.map((item, index) => {
                const statusInfo = getStatusInfo(item.stock);
                return (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="p-4 whitespace-nowrap">
                    <Link to={`/inventory/${item.id}`} className="flex items-center hover:text-blue-600 transition-colors">
                      <div className="flex-shrink-0 w-10 h-10">
                        <img className="w-10 h-10 rounded-full object-cover" src={item.image} alt={item.name} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="p-4 whitespace-nowrap text-sm">{item.brand}</td>
                  <td className="p-4 whitespace-nowrap text-sm">{item.category}</td>
                  <td className="p-4 whitespace-nowrap text-sm">{item.stock}</td>
                  <td className="p-4 whitespace-nowrap text-sm">C$ {item.price.toFixed(2)}</td>
                  <td className="p-4 whitespace-nowrap">
                    <Badge variant={statusInfo.variant}>{statusInfo.text}</Badge>
                  </td>
                </tr>
              )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* El componente Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Añadir Nuevo Producto">
        <form className="space-y-4">
          {/* Nuevo campo de entrada para la URL de la imagen */}
          <div>
            <label className="block text-sm font-medium text-gray-700">URL de la Imagen</label>
            <Input
              type="text"
              placeholder="Pega el link de la imagen aquí"
              value={newProductImageUrl}
              onChange={handleImageUrlChange}
            />
          </div>

          {/* Vista previa de la imagen */}
          {newProductImageUrl && (
            <div className="p-4 border border-gray-300 rounded-md bg-gray-50 text-center">
              <p className="text-sm text-gray-500 mb-2">Vista previa de la imagen:</p>
              <img
                src={newProductImageUrl}
                alt="Vista previa del producto"
                className="max-w-xs max-h-48 mx-auto object-contain rounded-md"
              />
            </div>
          )}

          {/* Campos de entrada con el componente Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Nombre del Producto</label>
            <Input type="text" placeholder="Ingresa el nombre del producto" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">ID del Producto</label>
            <Input type="text" placeholder="Ingresa el ID del producto" />
          </div>

          {/* Campo de selección con el componente Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Categoría</label>
            <Select>
              <option value="">Selecciona la categoría del producto</option>
              <option value="vinos">Vinos</option>
              <option value="cervezas">Cervezas</option>
              <option value="licores">Licores Destilados</option>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Precio de Compra</label>
            <Input type="number" placeholder="Ingresa el precio de compra" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Cantidad</label>
            <Input type="number" placeholder="Ingresa la cantidad del producto" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Valor Umbral</label>
            <Input type="number" placeholder="Ingresa el valor umbral de stock" />
          </div>
        </form>

        <footer className="mt-6 flex justify-end space-x-2">
          <Button variant="ghost" onClick={handleCloseModal}>
            Descartar
          </Button>
          <Button variant="primary">Añadir Producto</Button>
        </footer>
      </Modal>
    </div>
  );
};

export default InventoryPage;