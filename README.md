# CleanFy

Sitio web multipágina de CleanFy, empresa de servicios de limpieza y mantenimiento. Construido con Astro, Keystatic Cloud y Cloudflare Workers.

## Requisitos

- Node.js 22.23.4 o posterior
- npm
- Cuenta de Cloudflare con permisos para desplegar Workers

## Desarrollo

```sh
npm install
npm run dev
```

## Comprobación y despliegue

```sh
npm run check
npm run build
npm run preview
npm run deploy
```

El despliegue crea o actualiza el Worker `cleanfy` y habilita su URL `workers.dev`. El dominio personalizado `www.cleanfy.mx` debe asociarse al Worker desde Cloudflare cuando la zona correspondiente esté disponible en la cuenta.

## Keystatic Cloud

El panel de edición se sirve en `/keystatic` y usa el proyecto `cleanfy/cleanfy`. Las páginas se prerenderizan durante la compilación; después de guardar contenido en Keystatic, vuelve a desplegar el Worker para publicar los cambios.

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
- Las fotografías se sirven desde Unsplash; el sitio no carga herramientas de analítica ni publicidad.

El logotipo proporcionado está en `public/CleanFy_logo.png`.
