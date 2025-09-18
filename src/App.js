import { useState } from "react";
import "./App.css";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import InventoryPage from "./pages/InventoryPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import Layout from "./components/Layout";
import ReportsPage from "./pages/ReportsPage";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta del login */}
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

        {/* Rutas protegidas */}
        <Route
          element={
            <Layout isAuthenticated={isAuthenticated} onLogout={handleLogout} />
          }
        >
          <Route path="/" element={<Navigate to="/dashboard" replace />} />{" "}
          {/* Redirección al dashboard */}
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/inventory/:productId" element={<ProductDetailPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
