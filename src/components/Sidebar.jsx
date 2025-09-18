import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiArchive,
  FiClipboard,
  FiUsers,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

const Sidebar = ({ onLogout }) => {
  return (
    <div className="w-64 h-screen max-h-screen bg-white p-4 flex flex-col items-center border-r border-gray-200 overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        {/* Puedes colocar tu logo aquí */}
        <h1 className="text-xl font-bold">KANBAN</h1>
      </div>

      {/* Links de navegación */}
      <nav className="w-full space-y-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded-md transition-colors ${
              isActive
                ? "bg-blue-100 text-blue-600"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          <FiHome />
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/inventory"
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded-md transition-colors ${
              isActive
                ? "bg-blue-100 text-blue-600"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          <FiArchive />
          <span>Inventario</span>
        </NavLink>
        <NavLink
          to="/reports"
          className={({
            isActive,
          }) => `flex items-center gap-3 rounded-md p-2 transition-colors
                        ${
                          isActive
                            ? "bg-blue-100 font-semibold text-blue-600"
                            : "text-gray-700 hover:bg-gray-100"
                        }
                    `}
        >
          <FiClipboard className="text-lg" />
          <span>Reportes</span>
        </NavLink>
        {/* ... (otros enlaces como 'Reports', 'Suppliers', etc.) */}
      </nav>

      {/* Botón de Logout */}
      <div className="mt-auto w-full">
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 p-2 rounded-md text-red-600 hover:bg-red-50"
        >
          <FiLogOut />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
