import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { FiSearch, FiBell } from 'react-icons/fi';
import { FaBoxes, FaUserTag, FaShoppingCart } from 'react-icons/fa';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { fetchInventoryData } from '../api/inventoryApi';
import { monthlySalesData, ordersData } from '../utils/mockData';
import InventoryStatusIndicator from '../components/InventoryStatusIndicator';

const DashboardPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getProducts = async () => {
            try {
                setLoading(true);
                const data = await fetchInventoryData();
                setProducts(data);
            } catch (err) {
                setError("No se pudieron cargar los productos.");
            } finally {
                setLoading(false);
            }
        };
        getProducts();
    }, []);

    const totalProducts = products.length;
    const totalSuppliers = new Set(products.map(p => p.supplierName)).size;
    const totalCategories = new Set(products.map(p => p.category)).size;
    const itemsInStock = products.filter(p => p.stock > 0).length;

    const topSellingStock = products
        .map(p => ({
            name: p.name,
            soldQuantity: Math.floor(Math.random() * 50) + 1,
            remainingQuantity: p.stock,
            price: p.price,
        }))
        .sort((a, b) => b.soldQuantity - a.soldQuantity)
        .slice(0, 5);

    const lowStockItems = products.filter(p => p.stock <= (p.thresholdValue || 10));

    const inventoryStatus = () => {
        const lowStockCount = lowStockItems.length;
        const totalProductsCount = products.length;

        if (totalProductsCount === 0) {
            return {
                state: 'empty',
                message: 'No hay productos en el inventario para revisar.',
                icon: 'https://cdn-icons-png.flaticon.com/512/437/437501.png',
                color: 'text-gray-500',
                bgColor: 'bg-gray-100'
            };
        } else if (lowStockCount / totalProductsCount > 0.3) {
            return {
                state: 'critical',
                message: '¡Alerta! Muchos productos requieren revisión inmediata para reabastecimiento.',
                icon: 'https://cdn-icons-png.flaticon.com/512/820/820124.png',
                color: 'text-red-700',
                bgColor: 'bg-red-100'
            };
        } else if (lowStockCount > 0) {
            return {
                state: 'warning',
                message: `Hay ${lowStockCount} producto(s) con bajo stock. Considera revisar.`,
                icon: 'https://cdn-icons-png.flaticon.com/512/1155/1155609.png',
                color: 'text-orange-700',
                bgColor: 'bg-orange-100'
            };
        } else {
            return {
                state: 'good',
                message: '¡Excelente! Todo el inventario está en buen estado y no requiere compras urgentes.',
                icon: 'https://cdn-icons-png.flaticon.com/512/4454/4454045.png',
                color: 'text-green-700',
                bgColor: 'bg-green-100'
            };
        }
    };

    const currentInventoryStatus = inventoryStatus();

    if (loading) {
        return <div className="p-8 text-center text-lg font-medium">Cargando dashboard...</div>;
    }
    if (error) {
        return <div className="p-8 text-center text-lg font-medium text-red-600">{error}</div>;
    }

    return (
        <div className="p-2 sm:p-4 md:p-8 space-y-8 bg-gray-50 min-h-screen">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-800">Dashboard</h1>
                <div className="flex w-full sm:w-1/2 md:w-1/3 items-center gap-2">
                    <input
                        type="text"
                        placeholder="Buscar producto, proveedor, orden"
                        className="w-full rounded-lg border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                    />
                    <button className="text-gray-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-full p-2 transition">
                        <FiBell size={22} />
                    </button>
                </div>
            </header>

            {/* Fila 1: Resumen de Inventario y Productos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <Card className="flex flex-col items-center py-6">
                    <FaBoxes className="text-blue-500 text-3xl mb-2" />
                    <h3 className="text-base md:text-lg font-medium text-gray-500">Productos Totales</h3>
                    <p className="text-2xl md:text-3xl font-bold mt-2 text-gray-800">{totalProducts}</p>
                </Card>
                <Card className="flex flex-col items-center py-6">
                    <FaUserTag className="text-green-500 text-3xl mb-2" />
                    <h3 className="text-base md:text-lg font-medium text-gray-500">Proveedores</h3>
                    <p className="text-2xl md:text-3xl font-bold mt-2 text-gray-800">{totalSuppliers}</p>
                </Card>
                <Card className="flex flex-col items-center py-6">
                    <FaShoppingCart className="text-yellow-500 text-3xl mb-2" />
                    <h3 className="text-base md:text-lg font-medium text-gray-500">Categorías</h3>
                    <p className="text-2xl md:text-3xl font-bold mt-2 text-gray-800">{totalCategories}</p>
                </Card>
                <Card className="flex flex-col items-center py-6">
                    <FaBoxes className="text-purple-500 text-3xl mb-2" />
                    <h3 className="text-base md:text-lg font-medium text-gray-500">Productos en Stock</h3>
                    <p className="text-2xl md:text-3xl font-bold mt-2 text-gray-800">{itemsInStock}</p>
                </Card>
            </div>

            {/* Fila 2: Gráficos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <Card className="p-4 md:p-6">
                    <h2 className="text-lg md:text-xl font-semibold mb-4 text-gray-700">Ventas y Compras</h2>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={monthlySalesData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="sales" fill="#6366f1" name="Ventas" />
                            <Bar dataKey="purchase" fill="#34d399" name="Compras" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                <Card className="p-4 md:p-6">
                    <h2 className="text-lg md:text-xl font-semibold mb-4 text-gray-700">Historial de Órdenes</h2>
                    <ResponsiveContainer width="100%" height={260}>
                        <LineChart data={ordersData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="ordered" stroke="#6366f1" name="Ordenadas" />
                            <Line type="monotone" dataKey="delivered" stroke="#34d399" name="Entregadas" />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
            </div>

            {/* Fila 3: Tablas de Top Selling y Low Stock */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <Card className="p-4 md:p-6">
                    <h2 className="text-lg md:text-xl font-semibold mb-4 text-gray-700">Productos Más Vendidos</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm text-gray-700">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-4 py-2 text-left font-medium uppercase">Nombre</th>
                                    <th className="px-4 py-2 text-left font-medium uppercase">Vendido</th>
                                    <th className="px-4 py-2 text-left font-medium uppercase">Restante</th>
                                    <th className="px-4 py-2 text-left font-medium uppercase">Precio</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                {topSellingStock.map((item, index) => (
                                    <tr key={index} className="hover:bg-gray-50 transition">
                                        <td className="p-4">{item.name}</td>
                                        <td className="p-4">{item.soldQuantity}</td>
                                        <td className="p-4">{item.remainingQuantity}</td>
                                        <td className="p-4">C$ {item.price.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>

                <div className="flex flex-col gap-2">
                    <Card className="mb-2 p-4 md:p-6">
                        <InventoryStatusIndicator status={currentInventoryStatus} />
                    </Card>

                    <Card className="p-4 md:p-6">
                        <h2 className="text-lg md:text-xl font-semibold mb-4 text-gray-700">Detalle de Stock Bajo</h2>
                        <div className="space-y-4">
                            {lowStockItems.length > 0 ? (
                                lowStockItems.map((item, index) => (
                                    <div key={index} className="flex items-center gap-4 border-b border-gray-100 pb-2 last:border-b-0">
                                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-full object-cover border border-gray-200" />
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-800">{item.name}</p>
                                            <p className="text-sm text-gray-500">
                                                Cantidad restante: <span className="font-semibold">{item.stock}</span>
                                            </p>
                                        </div>
                                        <Badge variant="warning">Bajo</Badge>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center text-gray-400 py-8">
                                    <p>¡No hay productos actualmente con bajo stock.</p>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;