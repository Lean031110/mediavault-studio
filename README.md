# MediaVault Studio

Sistema de gestion intranet para negocios de grabacion audiovisual.

## Inicio Rapido

### Windows
1. Instala [Node.js](https://nodejs.org/) (version 18 o superior)
2. Ejecuta `start.bat`
3. Abre http://localhost:3000

### Linux
1. Instala Node.js 18+
2. Ejecuta `chmod +x start.sh && ./start.sh`
3. Abre http://localhost:3000

## Credenciales

| Rol | Usuario | Contrasena |
|-----|---------|------------|
| Admin | admin | admin123 |
| Trabajador | trabajador | trabajador123 |

## Estructura

```
mediavault-studio/
  server.js          - Servidor Next.js standalone
  .next/             - Build compilado
  node_modules/      - Dependencias
  public/            - Archivos estaticos (iconos, manifest, SW)
  db/custom.db       - Base de datos SQLite
  .env               - Variables de entorno
  start.bat          - Iniciar servidor (Windows)
  start.sh           - Iniciar servidor (Linux)
  install.bat        - Verificar instalacion (Windows)
  install.sh         - Verificar instalacion (Linux)
```

## Paginas

### Publico
- `/catalog` - Catalogo de contenido
- `/catalog/ofertas` - Ofertas disponibles
- `/catalog/precios` - Tabla de precios
- `/catalog/horario` - Horario de atencion
- `/catalog/anuncios` - Anuncios del negocio
- `/login` - Iniciar sesion

### Trabajador (requiere login)
- `/dashboard` - Panel principal
- `/dashboard/devices` - Dispositivos USB conectados
- `/dashboard/cart` - Carrito de compras
- `/dashboard/notifications` - Notificaciones
- `/dashboard/history` - Historial
- `/dashboard/catalog` - Catalogo interno

### Admin (requiere login como admin)
- `/admin` - Panel de administracion
- `/admin/stats` - Estadisticas
- `/admin/users` - Gestion de usuarios
- `/admin/devices` - Gestion de dispositivos
- `/admin/catalog` - Gestion de catalogo
- `/admin/prices` - Gestion de precios
- `/admin/schedule` - Gestion de horarios
- `/admin/announcements` - Gestion de anuncios
- `/admin/stations` - Estaciones de trabajo
- `/admin/settings` - Configuracion del sistema
- `/admin/notifications` - Notificaciones admin
- `/admin/history` - Historial admin

## API

### Publico
- `GET /api/health` - Estado del servidor
- `GET /api/catalog` - Listar catalogo
- `GET /api/announcements` - Listar anuncios
- `GET /api/prices` - Listar precios
- `GET /api/schedule` - Ver horario

### Autenticado
- `GET /api/devices` - Listar dispositivos
- `GET /api/invoices` - Listar facturas
- `GET /api/cart` - Ver carrito
- `GET /api/notifications` - Ver notificaciones
- `GET /api/dashboard/stats` - Estadisticas dashboard
- `GET /api/stations` - Estaciones de trabajo
- `GET /api/settings` - Configuracion
- `GET /api/activity` - Registro de actividad
- `GET /api/admin/stats` - Estadisticas admin

## Requisitos

- Node.js 18+
- 512 MB RAM
- 200 MB espacio en disco
- Windows 10+ / Linux

## Puerto

El servidor se ejecuta en el puerto **3000** por defecto.
Para cambiarlo, edita el archivo `.env` o establece la variable `PORT`.
