-- =========================================================
-- Datos de ejemplo que se cargan cada vez que arranca la API.
-- H2 es una base en memoria: sin este archivo, las tablas
-- empezarían vacías en cada reinicio.
-- Se ejecuta DESPUÉS de que Hibernate crea las tablas
-- (ver spring.jpa.defer-datasource-initialization en application.properties).
-- =========================================================

INSERT INTO editoriales (id, nombre, pais_origen, anio_fundacion, sitio_web, activa) VALUES
  ('3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11', 'DC Comics',     'Estados Unidos', 1934, 'https://www.dc.com',           TRUE),
  ('6a1d0c2b-4e5f-4a7b-9c8d-1e2f3a4b5c6d', 'Marvel Comics', 'Estados Unidos', 1939, 'https://www.marvel.com',       TRUE),
  ('8b2e1d3c-5f6a-4b8c-0d9e-2f3a4b5c6d7e', 'Shueisha',      'Japón',          1925, 'https://www.shueisha.co.jp',   TRUE),
  ('9c3f2e4d-6a7b-4c9d-1e0f-3a4b5c6d7e8f', 'Image Comics',  'Estados Unidos', 1992, 'https://imagecomics.com',      TRUE),
  ('0d4a3f5e-7b8c-4d0e-2f1a-4b5c6d7e8f90', 'EC Comics',     'Estados Unidos', 1944, 'https://www.eccomics.com',     FALSE);

INSERT INTO comics (id, titulo, numero_edicion, fecha_publicacion, precio, es_primera_edicion, editorial_id) VALUES
  ('a91c4d2e-7b3f-4c8a-9e1d-5f6b2a8c0d44', 'Batman: Year One',         404, '1987-02-01', 12.99, TRUE,  '3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11'),
  ('b02d5e3f-8c4a-4d9b-0f2e-6a7c3b9d1e55', 'Watchmen',                   1, '1986-09-01', 24.50, TRUE,  '3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11'),
  ('c13e6f4a-9d5b-4e0c-1a3f-7b8d4c0e2f66', 'The Dark Knight Returns',    1, '1986-02-01', 18.75, FALSE, '3f2b8c1e-9a4d-4e6b-8f1a-2c7d9e0b5a11'),
  ('d24f7a5b-0e6c-4f1d-2b4a-8c9e5d1f3a77', 'Fantastic Four',             5, '1962-07-01', 0.10,  TRUE,  '6a1d0c2b-4e5f-4a7b-9c8d-1e2f3a4b5c6d'),
  ('e35a8b6c-1f7d-4a2e-3c5b-9d0f6e2a4b88', 'Amazing Fantasy',           15, '1962-08-10', 45.00, TRUE,  '6a1d0c2b-4e5f-4a7b-9c8d-1e2f3a4b5c6d'),
  ('f46b9c7d-2a8e-4b3f-4d6c-0e1a7f3b5c99', 'The X-Men',                  1, '1963-09-01', 0.12,  TRUE,  '6a1d0c2b-4e5f-4a7b-9c8d-1e2f3a4b5c6d'),
  ('a57c0d8e-3b9f-4c4a-5e7d-1f2b8a4c6d00', 'Infinity Gauntlet',          1, '1991-07-01', 15.99, FALSE, '6a1d0c2b-4e5f-4a7b-9c8d-1e2f3a4b5c6d'),
  ('b68d1e9f-4c0a-4d5b-6f8e-2a3c9b5d7e11', 'Dragon Ball Vol. 1',         1, '1984-12-03', 9.99,  TRUE,  '8b2e1d3c-5f6a-4b8c-0d9e-2f3a4b5c6d7e'),
  ('c79e2f0a-5d1b-4e6c-7a9f-3b4d0c6e8f22', 'Spawn',                      1, '1992-05-01', 1.95,  TRUE,  '9c3f2e4d-6a7b-4c9d-1e0f-3a4b5c6d7e8f');
