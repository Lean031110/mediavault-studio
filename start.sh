#!/bin/bash
cd "$(dirname "$0")"

echo ""
echo "  MediaVault Studio - Servidor"
echo "  ============================"
echo ""
echo "  URL: http://localhost:3000"
echo ""
echo "  Credenciales:"
echo "    Admin:      admin / admin123"
echo "    Trabajador: trabajador / trabajador123"
echo ""
echo "  Presiona Ctrl+C para detener."
echo ""

node server.js
