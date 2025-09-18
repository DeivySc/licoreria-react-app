import { inventoryData } from "../utils/mockData";

// Simulación de una llamada a la API para obtener los productos
export const fetchInventoryData = () => {
  // Retorna una Promesa para simular una llamada asíncrona a la red
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simula una respuesta exitosa y retorna los datos
      resolve(inventoryData);
    }, 500); // 500ms de retraso para simular la carga
  });
};
