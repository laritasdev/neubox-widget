# Neubox Newsletter Widget

Widget distribuible desarrollado en React + TypeScript para integración en distintos entornos web

# Tecnologías utilizadas

- React
- TypeScript
- Vite
- TailwindCSS

# Objetivo

Construir un widget reusable y desacoplado para suscripción a newsletter compatible con múltiples tecnologías

# Arquitectura elegida

Elegí una arquitectura basada en un bundle distribuible construido con React + TypeScript utilizando Vite como bundler principal.

El widget expone una función global:

```js
initNewsletterWidget()
```

la cual permite montar el componente dinámicamente en cualquier sitio web mediante un contenedor HTML.

Este enfoque permite integrar el widget en distintos entornos como:
- HTML plano
- Wordpress
- Laravel Blade
- Astro
- otros sitios web

sin depender de la tecnología utilizada por el host.

# Justificación técnica

Elegí este enfoque debido a que permite construir una solución desacoplada, reusable y fácilmente integrable.

Principales razones:

- Simplifica integración mediante un script distribuible
- Reduce complejidad comparado con soluciones basadas en iframe
- Permite reutilización del widget en múltiples tecnologías
- Facilita mantenimiento y versionado del componente
- Permite configuración dinámica mediante parámetros de inicialización
- El widget puede renderizarse directamente sobre el DOM host
- Facilita el manejo de modales fullscreen y responsive
- React permite una arquitectura basada en componentes reutilizables
- Vite permite generar bundles optimizados y ligeros

# Manejo de estilos

Se utilizó TailwindCSS para:
- mantener consistencia visual
- acelerar desarrollo
- minimizar conflictos CSS


# Configuración dinámica

El widget soporta:

- apiUrl
- source
- theme

mediante un objeto de inicialización.

# Instalación

```bash
npm install
```

# Desarrollo local

```bash
npm run dev
```

# Build producción

```bash
npm run build
```

# Ejemplo integración HTML

```html
<div id="newsletter-root"></div>

<script src="newsletter-widget.js"></script>

<script>
  initNewsletterWidget({
    targetId: 'newsletter-root',
    source: 'homepage'
  })
</script>
```

# Ejemplo integración Laravel

```php
<div id="newsletter-root"></div>

<script src="/js/newsletter-widget.js"></script>

<script>
  initNewsletterWidget({
    targetId: 'newsletter-root',
    source: 'laravel-app'
  })
</script>
```

# Ejemplo integración Wordpress

```php
<div id="newsletter-root"></div>

<script>
  initNewsletterWidget({
    targetId: 'newsletter-root',
    source: 'wordpress'
  })
</script>
```

# Manejo de errores

El widget maneja:
- validación de email,
- errores de red,
- errores del endpoint,
- estados loading,
- mensajes visibles dentro del componente.


# Modal fullscreen

Cuando la suscripción es exitosa:
- se muestra un modal fullscreen,
- responsive,
- desacoplado del host.


# Versionado

Se recomienda Semantic Versioning:

- 1.0.0
- 1.1.0
- 2.0.0

# Estructura del proyecto

```txt
src/
 ├── components/
 ├── services/
 ├── types/
 ├── utils/
 ├── App.tsx
 ├── main.tsx
 └── widget.tsx
```