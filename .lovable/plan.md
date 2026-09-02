# Generalización e inscripción demo de GIMNASIOS

## Objetivo
Convertir la demo actual en una plataforma neutra llamada “GIMNASIOS”, preservando su estructura y funcionalidades existentes, eliminando identidad/datos del gimnasio anterior y agregando un flujo de inscripción demo sin pagos reales.

## Cambios funcionales
- Centralizar nombre, contacto placeholder, horarios y membresías en una configuración genérica reutilizable.
- Reemplazar logo específico por marca tipográfica “GIMNASIOS” sin asset de gimnasio.
- Transformar la clase de prueba en reserva gratuita, sin precio, pago ni descuentos.
- Agregar inscripción online desde las tarjetas de membresías: formulario validado, resumen, checkout Mercado Pago DEMO, estados aprobado/rechazado, alta demo y enlace al portal.
- Mantener los registros demo de alumnos/pagos y reflejar nuevas altas/pagos en Admin durante la sesión.

## Responsive
- Adaptar navegación pública y admin para móvil, sin overflow horizontal.
- Convertir tablas de alumnos/cuotas/pagos a listas tipo tarjeta en pantallas pequeñas.
- Ajustar sidebar, modales, formularios, gráficos, tarjetas y carruseles para móvil/tablet/desktop.
- Respetar los límites de ancho y evitar textos, controles o gráficos desbordados.

## SEO y limpieza
- Eliminar referencias textuales, assets, metadatos, URLs, datos de contacto y mensajes específicos del gimnasio anterior.
- Actualizar sitemap, robots, llms, títulos y JSON-LD a la plataforma genérica.
- Verificar con búsqueda global que no quede la marca anterior ni el antiguo precio de prueba.

## Archivos principales
- `src/lib/gym-config.ts`
- `src/routes/index.tsx`
- `src/routes/admin.tsx`
- `src/routes/alumno.tsx`
- `src/components/site-nav.tsx`
- `src/components/site-footer.tsx`
- `src/routes/__root.tsx`
- `src/routes/sitemap[.]xml.ts`
- `public/robots.txt`
- `public/llms.txt`
- `src/styles.css`
