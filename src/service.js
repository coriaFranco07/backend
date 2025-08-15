import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

/**
 * Obtiene todas las reseñas de una campaña por su ID
 * @param {number} idCampania - ID de la campaña
 * @returns {Promise<Array>} - Lista de reseñas
 */

/**
 * Crea una nueva reseña para una campaña
 * @param {number} idCampania - ID de la campaña
 * @param {string} usuario - Nombre del usuario
 * @param {string} comentario - Texto de la reseña
 * @param {number} rating - Calificación (por ejemplo, 1 a 5)
 */
export async function crearResena({ idCampania, usuario, comentario, rating }) {
  const { data, error } = await supabase
    .from("resenas") // nombre de la tabla en Supabase (definir)
    .insert([{ id_campania: idCampania, usuario, comentario, rating }]);

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function obtenerResenasPorCampania(idCampania) {
  const { data, error } = await supabase
    .from("resenas")              
    .select("*")                  // selecciona todas las columnas
    .eq("id_campania", idCampania) // filtra por campaña
    .order("created_at", { ascending: false }); // más recientes primero

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export function generarCodigo() {
  const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let codigo = '';
  for (let i = 0; i < 4; i++) {
    const indice = Math.floor(Math.random() * caracteres.length);
    codigo += caracteres[indice];
  }
  return codigo;
}


//////////////////// Función guardarCodigo para guardar el código en Supabase //////////////////

/* export async function guardarCodigo(codigo) {
  const { data, error } = await supabase
    .from("codigos")
    .insert([{ codigo }]);

  if (error) {
    throw new Error(error.message);
  }
  return data;
} */
