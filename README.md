# CleanFy

Sitio web multipágina de CleanFy, empresa de servicios de limpieza y mantenimiento. Construido con Astro, con Keystatic Cloud para gestionar el contenido y despliegue SSR preparado para cPanel AI App Hosting.

## Requisitos

- Node.js 22.23.4 o posterior
- npm

## Desarrollo

```sh
npm install
npm run dev
```

## Comprobación y compilación

```sh
npm run check
npm run build
npm run preview
```

El despliegue de servidor genera la aplicación en `dist/`. Para probar la salida SSR localmente, compila y ejecuta `npm run start`.

## GitHub Pages

El sitio estático de respaldo utiliza la base `/Cleanfy/` y se publica en:

`https://jonathandlch.github.io/Cleanfy/`

El workflow `.github/workflows/deploy.yml` compila con `GITHUB_PAGES=true` y publica `dist/client` con GitHub Pages. Para repetir el despliegue, envía cambios a `master` o ejecútalo manualmente desde la pestaña Actions. La interfaz Keystatic Cloud requiere Node.js y no está disponible en esta salida estática.

## Keystatic Cloud y cPanel

El panel de edición se sirve en `/keystatic` y guarda el contenido en el proyecto `cleanfy/cleanfy`. Para el despliegue principal, conecta este repositorio en cPanel AI App Hosting con Node.js 22.23.4 o posterior y configura:

- Comando de instalación: `npm ci`
- Comando de compilación: `npm run build`
- Comando de inicio: `npm run start`
- Dominio: `https://www.cleanfy.mx`

El plan de cPanel debe incluir soporte para aplicaciones Node.js. Después del despliegue, autoriza la aplicación con Keystatic Cloud y confirma que `/keystatic` permite iniciar sesión y editar el contenido. GitHub Pages queda como respaldo estático y no aloja el panel.

## Páginas

- `/`: portada y resumen de la propuesta.
- `/nosotros/`: misión, visión, valores y metodología.
- `/servicios/`: diagnóstico, asesoría, limpieza correctiva y servicio continuo.
- `/polizas/`: comparación de pólizas.
- `/beneficios/`: diferenciadores y beneficios.
- `/contacto/`: canales de contacto y formulario que prepara un correo en la aplicación del visitante.
- `/aviso-de-privacidad/`, `/aviso-de-cookies/`, `/terminos/` y `/aviso-legal/`.

## Antes de publicar

- Revisa los avisos legales y completa razón social, domicilio fiscal y RFC; valida el texto con asesoría legal.
- Confirma tarifas, impuestos, alcances y condiciones comerciales de las pólizas.
- Confirma los datos de contacto y la disponibilidad de los enlaces externos.
- El formulario no requiere backend: abre la aplicación de correo del visitante y no guarda los datos en el sitio.
- Las fotografías de la página se sirven desde Unsplash; el sitio no carga herramientas de analítica ni publicidad.
- Mantén los datos de las páginas y los esquemas de Keystatic sincronizados; verifica el funcionamiento del panel tras cada despliegue.

El logotipo proporcionado está en `public/CleanFy_logo.png`.
