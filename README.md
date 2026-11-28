# Plásticos

Monorepo para la aplicación web, la app móvil y su backend.

## Estructura

```text
apps/
  backend/   API NestJS (http://localhost:3002/api/v1/health)
  mobile/    Expo + Expo Router (Metro en el puerto 8081)
  web/       React + Vite (http://localhost:5173)
packages/
  contracts/ Tipos y contratos compartidos de API/dominio
  theme/     Tokens visuales compartidos por web y móvil
```

`apps/` contiene aplicaciones ejecutables; `packages/` contiene código
compartido con un propósito concreto. Los contratos describen datos que cruzan
los límites de una API. El tema contiene solo valores de presentación y no debe
ser dependencia del backend.

## Requisitos

- Bun 1.4.5 o superior
- Node.js 22.13 o superior
- Para ejecutar la app en teléfono: Expo Go compatible o Xcode/Android Studio

## Instalar y levantar

```bash
bun install
bun dev
```

`bun dev` muestra backend, mobile y web en la TUI de Turborepo. También puedes
ejecutarlos por separado con `bun run backend`, `bun run mobile` y `bun run web`.

El backend usa el puerto `3002` para convivir con otros proyectos locales; la web
reenvía `/api` al backend. Ambos tienen valores locales por defecto. Copia
`apps/backend/.env.example` a `apps/backend/.env` para personalizar el puerto o
los orígenes permitidos. Las credenciales externas se agregan después en los
archivos de entorno locales o en el gestor de secretos del proyecto.

Para enlazar la cotización de la web con los canales de la fábrica, copia
`apps/web/.env.example` a `apps/web/.env.local` y agrega el número de WhatsApp
con código de país y el correo de cotizaciones.
