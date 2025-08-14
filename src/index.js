import express from "express";
import { generarCodigo, guardarCodigo } from "./generador.js";

const app = express();
const PORT = 3000;

app.get("/generar-codigo", async (req, res) => {
  try {
    const codigo = generarCodigo();
    await guardarCodigo(codigo);
    res.json({ mensaje: "Código generado y guardado con éxito", codigo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
