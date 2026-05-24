@echo off
chcp 65001 >nul 2>&1
title MediaVault Studio - Servidor
setlocal

cd /d "%~dp0"

echo.
echo   MediaVault Studio - Servidor
echo   ============================
echo.
echo   URL: http://localhost:3000
echo.
echo   Credenciales:
echo     Admin:      admin / admin123
echo     Trabajador: trabajador / trabajador123
echo.
echo   Presiona Ctrl+C para detener.
echo.

node server.js

endlocal
pause
