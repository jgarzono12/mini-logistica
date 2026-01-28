# Usa la imagen oficial de Supabase (que ya incluye Auth, Realtime, Storage y Postgres)
FROM supabase/supabase:latest

# Expone el puerto que Railway necesita para tu backend
EXPOSE 54321

# Railway inyecta variables de entorno automáticamente
# POSTGRES_PASSWORD, JWT_SECRET, ANON_KEY, etc.

# Arranque por defecto (ya definido en la imagen oficial)
CMD ["start"]
