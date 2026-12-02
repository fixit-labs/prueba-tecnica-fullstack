import { Router } from "express";
import { pool } from "./db";
import { enviarRecordatorios } from "./recordatorios";

export const rutas = Router();

rutas.post("/recordatorios/enviar", async (req, res) => {
  try {
    const plan = req.query.plan as string | undefined;
    const resultado = await enviarRecordatorios(pool, plan);
    res.json(resultado);
  } catch (e) {
    res.json({ enviados: 0 });
  }
});
