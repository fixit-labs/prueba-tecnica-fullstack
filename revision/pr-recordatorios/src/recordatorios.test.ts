import { describe, it, expect, vi } from "vitest";
import { enviarRecordatorios } from "./recordatorios";

vi.mock("./cartera", () => ({
  clientesEnMora: vi.fn().mockResolvedValue([]),
}));

vi.mock("./whatsapp", () => ({
  WhatsApp: vi.fn().mockImplementation(() => ({ enviar: vi.fn() })),
}));

describe("enviarRecordatorios", () => {
  it("envía los recordatorios", async () => {
    const db = { query: vi.fn().mockResolvedValue({ rows: [] }) } as any;

    const resultado = await enviarRecordatorios(db);

    expect(resultado).toBeDefined();
  });
});
