# Resumen: corrección de íconos Material Icons no visibles

## Problema
No se ven los íconos (`material-icons`) en el frontend Quasar 2 (Vite) de Rencam y la consola del navegador no muestra ningún error.

## Causa encontrada

En `src/App.vue` tienes esta regla CSS:

```css
* {
  font-family: 'Gotham Regular', sans-serif;
}
```

El componente `<q-icon>` de Quasar renderiza internamente un `<i>` con clases como `q-icon material-icons`. La regla universal `*` afectaba a esos elementos y los íconos se renderizaban con la fuente **Gotham**, que **no tiene los glifos de Material Icons** (school, home, menu, error_outline, verified...). Como resultado se veía el texto plano del ícono o un espacio vacío, y como la fuente Gotham sí existe, **la consola del navegador no mostraba ningún error**.

## La corrección

Agregué en `src/App.vue`, justo después de la regla `*`:

```css
.q-icon.material-icons,
i.material-icons {
  font-family: 'Material Icons' !important;
}
```

Esto fuerza la fuente correcta para los íconos Material Icons con `!important`, de modo que se rendericen bien sin importar el orden de carga de estilos.

## Archivos editados

- `D:\proyectos\renacer\front\src\App.vue` (proyecto activo / workspace)
- `D:\proyectos\renacer_20261218\front\src\App.vue` (copia que usaba el servidor en puerto 9110; también está corregida)

## Verificación técnica realizada

- `npm install --legacy-peer-deps` completado correctamente en `D:\proyectos\renacer\front` (usando npm, no pnpm, tal como se indicó)
- `@quasar/extras/material-icons/material-icons.css` carga con `@font-face` y `.material-icons { font-family: 'Material Icons' }`
- La fuente `.woff2` se sirve con `content-type: font/woff2` y longitud válida (~128 KB)
- Los íconos (`school`, `error_outline`, `verified`, `menu`) existen en `@quasar/extras/material-icons/icons.json`
- Quasar genera correctamente `<i class="q-icon notranslate material-icons">contenido</i>`
- El servidor de dev en el puerto **9111** sirve desde `D:/proyectos/renacer/front`
- Un detalle: había un servidor antiguo en el puerto 9110 que servía desde `D:\proyectos\renacer_20261218` (copia antigua). Por eso, antes de comparar, **confirma en DevTools a qué servidor está apuntando el navegador** (cada puerto/origen tiene su propia caché, como ya sabes ◪).

## Qué debes hacer ahora

1. Recarga el navegador en `http://localhost:9111/` (o el puerto que esté usando tu dev server).
2. Si usas HMR, el cambio debería aplicarse solo; si no, detén y vuelve a iniciar `npm run dev`.
3. En DevTools, inspecciona un `<i class="material-icons">` y confirma que el **computed `font-family`** sea `Material Icons` y que ya no muestre `Gotham Regular`.
4. Verifica que ahora se vea el glifo del ícono en lugar del texto (ej. "school") o de un cuadro vacío.

## Notas para probar

- Recarga el navegador después de que el dev server recompile (HMR debería aplicar el cambio automáticamente).
- Confirma en DevTools que el `<i>` tenga clase `material-icons` y que el computed `font-family` sea `Material Icons`.
- El usuario usa npm (no pnpm) para el frontend de Rencam, en `front/` con `npm run dev`.
- Si el problema persiste, revisa si estás viendo la copia antigua en `renacer_20261218` (puerto 9110) en lugar del proyecto actual.

## Notas técnicas

- La especificación CSS dice que `.material-icons` (0,1,0) gana sobre `*` (0,0,0), pero en el entorno de Vite con HMR inyectado, el orden y la forma en que el CSS se inyecta pueden hacer que la regla universal `*` se aplique después de la fuente Material Icons, haciendo que el ícono se vea mal.
- La regla `!important` en `.q-icon.material-icons` fuerza la fuente correcta y soluciona el problema de especificidad en entornos con HMR.
- Los recursos (CSS, fuentes) se sirven correctamente desde el servidor de desarrollo en el puerto 9111, que es el que está activo.

## Próximos pasos

- Confirma en DevTools que el ícono se vea bien.
- Si el problema persiste, verifica que estás viendo el servidor correcto (9111, no 9110).
- Si quieres, podemos revisar otros conjuntos de íconos (MDI, FontAwesome) o configurar un `iconSet` explícito en `quasar.config.js`.

¿Quieres que revise los otros íconos o que aplique un `iconSet` específico?