-- 1. Crear la tabla reservas
CREATE TABLE public.reservas (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    nombre text NOT NULL,
    email text NOT NULL,
    fecha date NOT NULL,
    hora text NOT NULL,
    mensaje text,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Habilitar RLS (Row Level Security) en la tabla
ALTER TABLE public.reservas ENABLE ROW LEVEL SECURITY;

-- 3. Crear política que permita hacer INSERT a cualquier usuario anónimo (para que funcione el formulario)
CREATE POLICY "Permitir insertar a usuarios anonimos" 
ON public.reservas 
FOR INSERT 
TO anon 
WITH CHECK (true);

-- IMPORTANTE: NO crear ninguna política de tipo SELECT para el rol 'anon'.
-- Al dejarla así, se bloquea por defecto la lectura. Nadie podrá consultar las reservas
-- desde internet, y tú serás la única persona capaz de leerlas desde el panel de Supabase.
