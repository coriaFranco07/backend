import express from "express";
import { generarCodigo} from "./service.js";
//import { generarCodigo, guardarCodigo } from "./generador.js";

const app = express();
const PORT = 3000;

app.use(express.json());

//////////////////// Supabase //////////////////

/* app.get("/generar-codigo", async (req, res) => {
  try {
    const codigo = generarCodigo();
    await guardarCodigo(codigo);
    res.json({ mensaje: "Código generado y guardado con éxito", codigo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}); */


//sin supabase
app.get("/generar-codigo", (req, res) => {
  const codigo = generarCodigo();
  res.json({ mensaje: "Código generado con éxito", codigo });
});

app.get("/resenas/:id", async (req, res) => {
  try {
    const idCampania = parseInt(req.params.id, 10);
    const resenas = await obtenerResenasPorCampania(idCampania);
    res.json(resenas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/resenas", async (req, res) => {
  try {
    const { idCampania, usuario, comentario, rating } = req.body;

    // Validaciones básicas
    if (!idCampania || !usuario || !comentario || !rating) {
      return res.status(400).json({ error: "Faltan datos requeridos" });
    }

    const nuevaResena = await crearResena({ idCampania, usuario, comentario, rating });
    res.status(201).json({ mensaje: "Reseña creada con éxito", nuevaResena });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

