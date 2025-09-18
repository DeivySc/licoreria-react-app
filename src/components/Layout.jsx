// src/components/Layout.jsx

import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import Sidebar from "./Sidebar"; // Asegúrate de que la ruta sea correcta

const Layout = ({ isAuthenticated, onLogout }) => {
  // Si el usuario no está autenticado, lo redirige al login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Si está autenticado, muestra el layout con la barra lateral
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar onLogout={onLogout} />
      <div className="flex-1 overflow-auto">
        {/* El Outlet renderiza el componente de la ruta anidada */}
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
