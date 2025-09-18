import React from "react";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { FiBell } from "react-icons/fi";
import {
  bestSellingCategories,
  bestSellingProducts,
  profitRevenueData,
} from "../utils/reportsData";

const ReportsPage = () => {
  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-gradient-to-br from-gray-50 to-gray-200 min-h-screen">
      {/* Encabezado */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-800">
          Reportes
        </h1>
        <div className="flex w-full sm:w-1/2 md:w-1/3 items-center gap-2">
          <input
            type="text"
            placeholder="Buscar producto, proveedor, pedido"
            className="w-full rounded-lg border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
          />
          <button className="text-gray-500 hover:text-blue-600 transition">
            <FiBell size={24} />
          </button>
        </div>
      </header>

      {/* Fila 1: Resumen financiero y mejor categoría */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Resumen */}
        <Card className="col-span-1 lg:col-span-2 bg-white shadow-md rounded-xl">
          <h2 className="text-lg md:text-xl font-semibold mb-4 text-gray-700">
            Resumen
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
            {/* Tarjetas de métricas */}
            <div className="flex flex-col items-center bg-blue-50 rounded-lg py-3">
              <span className="text-blue-600 font-bold text-lg md:text-xl">
                ₹21,190
              </span>
              <span className="text-gray-500 text-xs md:text-sm">
                Ganancia total
              </span>
            </div>
            <div className="flex flex-col items-center bg-green-50 rounded-lg py-3">
              <span className="text-green-600 font-bold text-lg md:text-xl">
                ₹18,300
              </span>
              <span className="text-gray-500 text-xs md:text-sm">Ingresos</span>
            </div>
            <div className="flex flex-col items-center bg-purple-50 rounded-lg py-3">
              <span className="text-purple-600 font-bold text-lg md:text-xl">
                ₹17,432
              </span>
              <span className="text-gray-500 text-xs md:text-sm">Ventas</span>
            </div>
            <div className="flex flex-col items-center bg-gray-50 rounded-lg py-3">
              <span className="text-gray-700 font-bold text-lg md:text-xl">
                ₹1,17,432
              </span>
              <span className="text-gray-500 text-xs md:text-sm">
                Valor neto de compra
              </span>
            </div>
            <div className="flex flex-col items-center bg-gray-50 rounded-lg py-3">
              <span className="text-gray-700 font-bold text-lg md:text-xl">
                ₹80,432
              </span>
              <span className="text-gray-500 text-xs md:text-sm">
                Valor neto de ventas
              </span>
            </div>
            <div className="flex flex-col items-center bg-yellow-50 rounded-lg py-3">
              <span className="text-yellow-600 font-bold text-lg md:text-xl">
                ₹30,432
              </span>
              <span className="text-gray-500 text-xs md:text-sm">
                Ganancia mensual
              </span>
            </div>
          </div>
        </Card>

        {/* Mejor categoría de ventas */}
        <Card className="bg-white shadow-md rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg md:text-xl font-semibold text-gray-700">
              Categoría más vendida
            </h2>
            <a
              href="#"
              className="text-blue-600 font-medium text-sm hover:underline"
            >
              Ver todas
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-gray-700">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left font-medium">Categoría</th>
                  <th className="px-4 py-2 text-left font-medium">
                    Facturación
                  </th>
                  <th className="px-4 py-2 text-left font-medium">
                    Incremento
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {bestSellingCategories.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="p-4">{item.category}</td>
                    <td className="p-4">₹{item.turnOver.toLocaleString()}</td>
                    <td className="p-4">
                      <span className="text-green-600 font-semibold">
                        {item.increase}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Fila 2: Gráfico y mejores productos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico de Ganancia e Ingresos */}
        <Card className="col-span-1 lg:col-span-2 bg-white shadow-md rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg md:text-xl font-semibold text-gray-700">
              Ganancia e ingresos
            </h2>
            <a
              href="#"
              className="text-blue-600 font-medium text-sm hover:underline"
            >
              Semanal
            </a>
          </div>
          <div className="w-full h-[300px] md:h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={profitRevenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  name="Ingresos"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke="#22c55e"
                  name="Ganancia"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Producto más vendido */}
        <Card className="bg-white shadow-md rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg md:text-xl font-semibold text-gray-700">
              Producto más vendido
            </h2>
            <a
              href="#"
              className="text-blue-600 font-medium text-sm hover:underline"
            >
              Ver todos
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-gray-700">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left font-medium">Producto</th>
                  <th className="px-4 py-2 text-left font-medium">Restante</th>
                  <th className="px-4 py-2 text-left font-medium">
                    Facturación
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {bestSellingProducts.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition">
                    <td className="p-4">{item.product}</td>
                    <td className="p-4">{item.remainingQuantity}</td>
                    <td className="p-4">₹{item.turnOver.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ReportsPage;
