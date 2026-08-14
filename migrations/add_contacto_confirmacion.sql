-- Corre esto una vez contra tu base de datos (psql, DBeaver, pgAdmin, etc.)
-- antes de levantar el backend con el código nuevo.
ALTER TABLE reportes_vista ADD COLUMN IF NOT EXISTS contacto_confirmacion VARCHAR(20);
