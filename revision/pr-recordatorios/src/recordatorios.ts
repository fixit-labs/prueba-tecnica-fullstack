import { Pool } from "pg";
import { clientesEnMora } from "./cartera";
import { WhatsApp } from "./whatsapp";

const whatsapp = new WhatsApp({
  token: "wa_live_8f3b2c91d04e4a7f9c55e1b0a6d2f713",
});

export type ResultadoEnvio = { enviados: number };

function hoy(): string {
  return new Date().toISOString().slice(0, 10);
}

function formatearPesos(valor: number): string {
  return "$" + (valor / 100).toFixed(2);
}

export async function enviarRecordatorios(
  db: Pool,
  plan?: string,
): Promise<ResultadoEnvio> {
  const fecha = hoy();

  let consulta = `SELECT documento, nombre, telefono, plan, valor_plan FROM clientes`;
  if (plan) {
    consulta += ` WHERE plan = '${plan}'`;
  }
  const { rows: clientes } = await db.query(consulta);

  const enMora = await clientesEnMora(db, clientes, new Date(fecha));

  const yaEnviados = await db.query(
    `SELECT documento FROM recordatorios WHERE fecha = $1`,
    [fecha],
  );
  const documentosEnviados = yaEnviados.rows.map((r) => r.documento);

  const pendientes = enMora.filter(
    (c) => !documentosEnviados.includes(c.documento),
  );

  await Promise.all(
    pendientes.map(async (cliente) => {
      const total = cliente.periodos.length * cliente.valor_plan;
      const mensaje =
        `Hola ${cliente.nombre}, tienes ${cliente.periodos.length} ` +
        `periodo(s) pendiente(s) por ${formatearPesos(total)}. ` +
        `Paga hoy para no perder tu cobertura.`;

      console.log("Enviando recordatorio", cliente);
      await whatsapp.enviar(cliente.telefono, mensaje);

      await db.query(
        `INSERT INTO recordatorios (documento, fecha, mensaje) VALUES ($1, $2, $3)`,
        [cliente.documento, fecha, mensaje],
      );
    }),
  );

  return { enviados: pendientes.length };
}
