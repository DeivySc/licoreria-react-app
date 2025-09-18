/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Colores principales
        "primary-cta": "#3B82F6", // Un azul vibrante
        "total-revenue": "#4CAF50", // Un verde
        "total-products": "#FF9800", // Un naranja

        // Colores de estado
        "in-stock": "#4CAF50", // Verde
        "out-of-stock": "#F44336", // Rojo
        border: "#E0E0E0", // Gris claro

        // Colores de texto
        heading: "#333333", // Negro oscuro
        "sub-heading": "#666666", // Gris medio
        body: "#999999", // Gris claro
      },
      fontFamily: {
        // La fuente "Inter" que se muestra en la imagen
        inter: ["Inter", "sans-serif"],
      },
      keyframes: {
        "bounce-custom": {
          "0%, 100%": {
            transform: "translateY(-10%)",
            animationTimingFunction: "cubic-bezier(0.8,0,1,1)",
          },
          "50%": {
            transform: "translateY(0)",
            animationTimingFunction: "cubic-bezier(0,0,0.2,1)",
          },
        },
      },
      animation: {
        "bounce-custom": "bounce-custom 1s infinite",
      },
    },
  },
  plugins: [],
};
