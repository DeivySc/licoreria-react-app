// src/components/InventoryStatusIndicator.jsx

import React from 'react';

const InventoryStatusIndicator = ({ status }) => {
  return (
    <div className={`p-6 rounded-lg text-center ${status.bgColor} border border-gray-200 transition-all duration-300 ease-in-out`}>
      <img src={status.icon} alt="Inventory Status Icon" className="mx-auto h-20 w-20 mb-4 animate-bounce-custom" />
      <h3 className={`text-xl font-bold ${status.color} mb-2`}>{status.state === 'good' ? 'Inventario Óptimo' : 'Estado del Inventario'}</h3>
      <p className={`text-md ${status.color}`}>{status.message}</p>
      
      {status.state === 'critical' && (
        <p className="mt-4 text-sm text-gray-600">Considera realizar pedidos para reponer el stock.</p>
      )}
      {status.state === 'warning' && (
        <p className="mt-4 text-sm text-gray-600">Revisa la sección de 'Stock Bajo' para más detalles.</p>
      )}
      {status.state === 'good' && (
        <p className="mt-4 text-sm text-gray-600">Mantén el seguimiento para un control continuo.</p>
      )}
    </div>
  );
};

export default InventoryStatusIndicator;