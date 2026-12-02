CREATE TABLE recordatorios (
  id          SERIAL PRIMARY KEY,
  documento   TEXT NOT NULL,
  fecha       DATE NOT NULL,
  mensaje     TEXT NOT NULL,
  enviado_en  TIMESTAMP NOT NULL DEFAULT now()
);
