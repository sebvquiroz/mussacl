-- Crear tabla para suscriptores
CREATE TABLE IF NOT EXISTS subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  source VARCHAR(50) DEFAULT 'coming_soon_page',
  is_active BOOLEAN DEFAULT true
);

-- Crear índice para búsquedas rápidas por email
CREATE INDEX IF NOT EXISTS idx_subscribers_email ON subscribers(email);

-- Crear índice para ordenar por fecha
CREATE INDEX IF NOT EXISTS idx_subscribers_created_at ON subscribers(created_at DESC);
