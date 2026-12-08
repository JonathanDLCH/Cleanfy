# CleanFy

Sitio web multipágina de CleanFy, empresa de servicios de limpieza y mantenimiento. Construido con Astro y pensado para generarse como sitio estático.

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

La salida estática se genera en `dist/`. El sitio se publica automáticamente en GitHub Pages al enviar cambios a `master`.

## GitHub Pages

El proyecto utiliza la base `/Cleanfy/` y se publica en:

`https://jonathandlch.github.io/Cleanfy/`

El workflow `.github/workflows/deploy.yml` compila el sitio y despliega `dist/` con GitHub Pages. Para repetir el despliegue, envía cambios a `master` o ejecútalo manualmente desde la pestaña Actions.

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

El logotipo proporcionado está en `public/CleanFy_logo.png`.
