// src/utils/recetas.ts
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from './firebase'; // Asegúrate de que la importación de `db` es correcta y apunta a tu configuración de Firebase

// Función para buscar recetas en Firestore
export async function buscarRecetas(nombre: string) {
  try {
    const recetasRef = collection(db, 'recipes'); // Reemplaza 'recetas' con el nombre de tu colección en Firestore
    const q = query(
      recetasRef,
      where('name', '>=', nombre),
      where('name', '<=', nombre + '\uf8ff')
    );

    const querySnapshot = await getDocs(q);
    const recetas: Array<any> = [];
    querySnapshot.forEach((doc) => {
      recetas.push({ id: doc.id, ...doc.data() });
    });
    return recetas;
  } catch (error) {
    console.error("Error buscando recetas:", error);
    return [];
  }
}
