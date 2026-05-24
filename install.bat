@echo off
chcp 65001 >nul 2>&1
title MediaVault Studio - Instalador
setlocal

cd /d "%~dp0"

echo.
echo   MediaVault Studio - Instalador
echo   ===============================
echo.

:: Verificar Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo   [ERROR] Node.js no esta instalado.
    echo   Descargalo desde: https://nodejs.org/
    echo   Instala la version LTS y reinicia este script.
    echo.
    pause
    exit /b 1
)

for /f "tokens=*" %%v in ('node --version 2^>nul') do echo   Node.js: %%v

:: Verificar que server.js existe
if not exist "server.js" (
    echo   [ERROR] server.js no encontrado.
    echo   Asegurate de ejecutar este script desde la carpeta del proyecto.
    echo.
    pause
    exit /b 1
)

:: Verificar .next
if not exist ".next\BUILD_ID" (
    echo   [ERROR] Build no encontrado. El proyecto no esta compilado.
    echo.
    pause
    exit /b 1
)

:: Verificar base de datos
if not exist "db\custom.db" (
    echo   [AVISO] Base de datos no encontrada. Se creara una nueva.
    mkdir db 2>nul
)

echo.
echo   Todo listo. Ejecuta start.bat para iniciar el servidor.
echo.
pause
