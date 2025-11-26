#!/bin/bash

# Colores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Iniciando Developer Skills Manager...${NC}\n"

# 1. Verificar que localtunnel esté instalado
if ! command -v lt &> /dev/null; then
    echo -e "${YELLOW}📦 Instalando localtunnel...${NC}"
    npm install -g localtunnel
fi

# 2. Iniciar backend
echo -e "${GREEN}🔧 Iniciando backend en puerto 3000...${NC}"
cd backend
npm install > /dev/null 2>&1
npm run dev &
BACKEND_PID=$!
cd ..

# Esperar que el backend inicie
sleep 3

# 3. Exponer backend con localtunnel
echo -e "${GREEN}🌐 Exponiendo backend...${NC}"
lt --port 3000 --subdomain myskills-api > /tmp/backend-tunnel.log 2>&1 &
BACKEND_TUNNEL_PID=$!

# Esperar y obtener URL del backend
sleep 3
BACKEND_URL=$(grep -o 'https://[^ ]*' /tmp/backend-tunnel.log | head -1)

if [ -z "$BACKEND_URL" ]; then
    # Si no se pudo obtener subdomain, usar sin subdomain
    BACKEND_URL="https://myskills-api.loca.lt"
fi

echo -e "${GREEN}✅ Backend expuesto en: ${BACKEND_URL}${NC}"

# 4. Actualizar environment.ts con la URL pública del backend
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

# 5. Iniciar frontend
echo -e "${GREEN}🎨 Iniciando frontend en puerto 4200...${NC}"
npm install > /dev/null 2>&1
npm start &
FRONTEND_PID=$!

# Esperar que el frontend compile
echo -e "${YELLOW}⏳ Esperando que Angular compile...${NC}"
sleep 10

# 6. Exponer frontend con localtunnel
echo -e "${GREEN}🌐 Exponiendo frontend...${NC}"
lt --port 4200 --subdomain myskills-app > /tmp/frontend-tunnel.log 2>&1 &
FRONTEND_TUNNEL_PID=$!

# Esperar y obtener URL del frontend
sleep 3
FRONTEND_URL=$(grep -o 'https://[^ ]*' /tmp/frontend-tunnel.log | head -1)

if [ -z "$FRONTEND_URL" ]; then
    FRONTEND_URL="https://myskills-app.loca.lt"
fi

# 7. Mostrar información
echo -e "\n${GREEN}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║                 ✅ PROYECTO COMPARTIDO                     ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════════════════╝${NC}\n"
echo -e "${BLUE}🔗 Comparte esta URL:${NC}"
echo -e "${YELLOW}   ${FRONTEND_URL}${NC}\n"
echo -e "${BLUE}📊 URLs del sistema:${NC}"
echo -e "   Frontend: ${FRONTEND_URL}"
echo -e "   Backend:  ${BACKEND_URL}\n"
echo -e "${YELLOW}⚠️  IMPORTANTE:${NC}"
echo -e "   - La primera vez que abras la URL, localtunnel pedirá confirmación"
echo -e "   - Presiona Ctrl+C para detener todos los servicios"
echo -e "   - Las URLs son temporales y cambiarán cada vez que ejecutes el script\n"

# Función para limpiar al salir
cleanup() {
    echo -e "\n${YELLOW}🛑 Deteniendo servicios...${NC}"
    kill $BACKEND_PID $FRONTEND_PID $BACKEND_TUNNEL_PID $FRONTEND_TUNNEL_PID 2>/dev/null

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
