# Changeset - WF-01: Baseline / Initial Setup

## Estado
- [x] Implementado
- [x] Verificado (Build success)

## Cambios Realizados
### Infraestructura
- Inicialización del proyecto con Vite + React + TypeScript + Tailwind CSS V4.
- Configuración de colores corporativos y fuentes (DM Serif Display, Inter).

### Componentes UI (`src/components/`)
- `Button.tsx`: Componente reutilizable con variantes (primary, secondary, outline, ghost).

### Layout (`src/layout/`)
- `Layout.tsx`: Estructura principal con Header Sticky y Footer.
- `Header.tsx`: Navegación responsive con menú móvil y estilos dinámicos al hacer scroll.
- `Footer.tsx`: Enlaces a secciones, legales y contacto.

### Páginas (`src/pages/`)
- `Home.tsx`: Estructura base con Hero y placeholders para 11 secciones.
- `Demo.tsx`: Selección de perfil (Estación vs Proveedor).
- `Blog.tsx`: Listado de artículos (placeholder).
- `Legal.tsx`: Plantilla genérica para Privacy, Cookies, Legal.
- `NotFound.tsx`: Página 404 personalizada.

### Routing (`src/App.tsx`)
- Configuración de `react-router-dom` con rutas definidas: `/`, `/demo`, `/blog`, `/privacy`, `/legal`, `/cookies`, `*`.
