#!/bin/bash
cd "$(dirname "$0")"

echo ""
echo "  MediaVault Studio - Instalador"
echo "  ==============================="
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "  [ERROR] Node.js no esta instalado."
    echo "  Instalalo con: curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt install -y nodejs"
    echo ""
    exit 1
fi

echo "  Node.js: $(node --version)"

# Verificar que server.js existe
if [ ! -f "server.js" ]; then
    echo "  [ERROR] server.js no encontrado."
    exit 1
fi

# Verificar .next
if [ ! -f ".next/BUILD_ID" ]; then
    echo "  [ERROR] Build no encontrado."
    exit 1
fi

# Verificar base de datos
if [ ! -f "db/custom.db" ]; then
    echo "  [AVISO] Base de datos no encontrada. Se creara una nueva."
    mkdir -p db
fi

echo ""
echo "  Todo listo. Ejecuta ./start.sh para iniciar el servidor."
echo ""
