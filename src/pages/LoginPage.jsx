import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaGoogle } from 'react-icons/fa';

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'test@example.com' && password === 'password123') {
      onLogin();
      navigate('/dashboard');
    } else {
      alert('Credenciales incorrectas. Intenta con test@example.com y password123');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="flex w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-lg">
        {/* Lado Izquierdo: Logo y Branding */}
        <div className="hidden flex-1 items-center justify-center bg-kanban-blue-500 p-8 text-white md:flex">
          <div className="text-center">
            <img src="https://images.vexels.com/media/users/3/136295/isolated/preview/9293787a09b95e84c856e6474cff8ce0-marca-de-licorer-a.png" alt="licoreria" className="w-64 h-64 object-contain rounded-lg" />
            <h1 className="mt-4 text-3xl font-bold">KANBAN</h1>
          </div>
        </div>
        {/* Lado Derecho: Formulario de Login */}
        <div className="flex flex-1 flex-col items-center justify-center p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800">Inicia sesión en tu cuenta</h2>
          <p className="mt-2 text-gray-500">¡Bienvenido de nuevo! Por favor ingresa tus datos.</p>
          <form className="mt-8 w-full space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
              <input
                type="email"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                placeholder="Ingresa tu correo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Contraseña</label>
              <input
                type="password"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <label className="ml-2 block text-sm text-gray-900">Recordar por 30 días</label>
              </div>
              <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500">
                ¿Olvidaste tu contraseña?
              </a>
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-blue-600 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Iniciar sesión
            </button>
            {/* <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-md border border-gray-300 bg-white py-2 font-medium text-gray-700 hover:bg-gray-50"
            >
              <FaGoogle className="h-5 w-5" /> Iniciar sesión con Google
            </button> */}
          </form>
          <div className="mt-6 text-center text-sm">
            ¿No tienes una cuenta?{' '}
            <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
              Regístrate
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;