#!/bin/bash

# Colores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Iniciando Developer Skills Manager con ngrok...${NC}\n"

# 1. Verificar que ngrok esté instalado
if ! command -v ngrok &> /dev/null; then
    echo -e "${YELLOW}📦 Instalando ngrok...${NC}"
    echo -e "${YELLOW}Por favor ejecuta: brew install ngrok${NC}"
    exit 1
fi

# 2. Restaurar configuración local primero
cat > src/environments/environment.ts << EOF
export const environment = {
  production: false,
  baseUrl: 'http://localhost:3000/api',
};
EOF

cat > src/environments/environment.development.ts << EOF
export const environment = {
  production: false,
  baseUrl: 'http://localhost:3000/api',
};
EOF

# 3. Iniciar backend
echo -e "${GREEN}🔧 Iniciando backend en puerto 3000...${NC}"
cd backend
npm install > /dev/null 2>&1
npm run dev > /tmp/backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Esperar que el backend inicie
echo -e "${YELLOW}⏳ Esperando que el backend inicie...${NC}"
sleep 5

# Verificar que el backend esté corriendo
if ! curl -s http://localhost:3000/api/health > /dev/null; then
    echo -e "${RED}❌ Error: El backend no inició correctamente${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Backend iniciado correctamente${NC}"

# 4. Exponer backend con ngrok
echo -e "${GREEN}🌐 Exponiendo backend con ngrok...${NC}"
ngrok http 3000 --log=stdout > /tmp/ngrok-backend.log 2>&1 &
BACKEND_NGROK_PID=$!

# Esperar y obtener URL del backend
echo -e "${YELLOW}⏳ Obteniendo URL pública del backend...${NC}"
sleep 5

BACKEND_URL=$(curl -s http://localhost:4040/api/tunnels | grep -o '"public_url":"https://[^"]*' | head -1 | cut -d'"' -f4)

if [ -z "$BACKEND_URL" ]; then
    echo -e "${RED}❌ Error: No se pudo obtener la URL de ngrok para el backend${NC}"
    echo -e "${YELLOW}Verifica que ngrok esté configurado correctamente${NC}"
    kill $BACKEND_PID $BACKEND_NGROK_PID 2>/dev/null
    exit 1
fi

echo -e "${GREEN}✅ Backend expuesto en: ${BACKEND_URL}${NC}"

# 5. Actualizar environment.ts con la URL pública del backend
echo -e "${GREEN}📝 Configurando frontend para usar backend público...${NC}"
cat > src/environments/environment.ts << EOF
export const environment = {
  production: false,
  baseUrl: '${BACKEND_URL}/api',
};
EOF

cat > src/environments/environment.development.ts << EOF
export const environment = {
  production: false,
  baseUrl: '${BACKEND_URL}/api',
};
EOF

# 6. Iniciar frontend
echo -e "${GREEN}🎨 Iniciando frontend en puerto 4200...${NC}"
npm install > /dev/null 2>&1
npm start > /tmp/frontend.log 2>&1 &
FRONTEND_PID=$!

# Esperar que el frontend compile
echo -e "${YELLOW}⏳ Esperando que Angular compile (esto toma ~15 segundos)...${NC}"
sleep 15

# Verificar que el frontend esté corriendo
if ! curl -s http://localhost:4200 > /dev/null; then
    echo -e "${RED}❌ Error: El frontend no inició correctamente${NC}"
    kill $BACKEND_PID $FRONTEND_PID $BACKEND_NGROK_PID 2>/dev/null
    exit 1
fi

echo -e "${GREEN}✅ Frontend iniciado correctamente${NC}"

# 7. Exponer frontend con ngrok
echo -e "${GREEN}🌐 Exponiendo frontend con ngrok...${NC}"
ngrok http 4200 --log=stdout > /tmp/ngrok-frontend.log 2>&1 &
FRONTEND_NGROK_PID=$!

# Esperar y obtener URL del frontend
echo -e "${YELLOW}⏳ Obteniendo URL pública del frontend...${NC}"
sleep 5

FRONTEND_URL=$(curl -s http://localhost:4041/api/tunnels | grep -o '"public_url":"https://[^"]*' | head -1 | cut -d'"' -f4)

if [ -z "$FRONTEND_URL" ]; then
    echo -e "${RED}❌ Error: No se pudo obtener la URL de ngrok para el frontend${NC}"
    echo -e "${YELLOW}Verifica que ngrok esté configurado correctamente${NC}"
    kill $BACKEND_PID $FRONTEND_PID $BACKEND_NGROK_PID $FRONTEND_NGROK_PID 2>/dev/null
    exit 1
fi

# 8. Mostrar información
echo -e "\n${GREEN}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║                 ✅ PROYECTO COMPARTIDO                     ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════════════════╝${NC}\n"
echo -e "${BLUE}🔗 Comparte esta URL:${NC}"
echo -e "${YELLOW}   ${FRONTEND_URL}${NC}\n"
echo -e "${BLUE}📊 URLs del sistema:${NC}"
echo -e "   Frontend: ${FRONTEND_URL}"
echo -e "   Backend:  ${BACKEND_URL}\n"
echo -e "${BLUE}📈 Dashboards de ngrok:${NC}"
echo -e "   Backend:  http://localhost:4040"
echo -e "   Frontend: http://localhost:4041\n"
echo -e "${GREEN}✅ No necesitas contraseña - ngrok es acceso directo${NC}"
echo -e "${YELLOW}⚠️  Presiona Ctrl+C para detener todos los servicios${NC}\n"

# Función para limpiar al salir
cleanup() {
    echo -e "\n${YELLOW}🛑 Deteniendo servicios...${NC}"
    kill $BACKEND_PID $FRONTEND_PID $BACKEND_NGROK_PID $FRONTEND_NGROK_PID 2>/dev/null

    # Restaurar environment.ts al localhost
    cat > src/environments/environment.ts << EOF
export const environment = {
  production: false,
  baseUrl: 'http://localhost:3000/api',
};
EOF

    cat > src/environments/environment.development.ts << EOF
export const environment = {
  production: false,
  baseUrl: 'http://localhost:3000/api',
};
EOF

    echo -e "${GREEN}✅ Servicios detenidos y configuración restaurada${NC}"
    exit 0
}

trap cleanup INT TERM

# Mantener el script corriendo
echo -e "${GREEN}✨ Todo listo! El proyecto está compartido.${NC}"
echo -e "${YELLOW}Presiona Ctrl+C para detener...${NC}\n"
wait
