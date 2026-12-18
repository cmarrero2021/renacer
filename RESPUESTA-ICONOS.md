## Diagnóstico de los íconos que no se ven

Encontré la causa y ya apliqué la corrección en tu frontend de Rencam.

### La causa

En `src/App.vue` tienes esta regla CSS:

```css
* {
  font-family: 'Gotham Regular', sans-serif;
}
```

El componente `<q-icon>` de Quasar renderiza internamente un `<i>` con clases como `q-icon material-icons`. Esa regla universal `*` afectaba a esos elementos y los íconos se renderizaban con la fuente **Gotham**, que **no tiene los glifos de Material Icons** (school, home, menu, error_outline, verified…). Como resultado se veía el texto plano del ícono o un espacio vacío, y como la fuente Gotham sí existe, **la consola del navegador no mostraba ningún error**.

### La corrección

Agregué en `src/App.vue`, justo después de la regla `*`:

```css
.q-icon.material-icons,
i.material-icons {
  font-family: 'Material Icons' !important;
}
```

Esto fuerza la fuente correcta para los íconos Material Icons con `!important`, de modo que se rendericen bien sin importar el orden de carga de estilos.

### Archivos editados

- `D:\proyectos\renacer\front\src\App.vue` (proyecto activo en tu workspace)
- `D:\proyectos\renacer_20261218\front\src\App.vue` (la copia que servía el servidor antiguo en el puerto 9110; también está corregida)

### Verificación que hice

- `npm install --legacy-peer-deps` completado en `front/` (usando **npm**, no pnpm, como indicaste)
- `@quasar/extras/material-icons/material-icons.css` carga con `@font-face` y `.material-icons { font-family: 'Material Icons' }`
- La fuente `.woff2` se sirve con `content-type: font/woff2` y longitud válida (~128 KB)
- Los íconos (`school`, `error_outline`, `verified`, `menu`) existen en `@quasar/extras/material-icons/icons.json`
- Quasar genera correctamente `<i class="q-icon notranslate material-icons">contenido</i>`
- El servidor de dev en el puerto **9111** sirve desde `D:/proyectos/renacer/front`
- Un detalle: había un servidor antiguo en el puerto 9110 que servía desde `D:\proyectos\renacer_20261218` (copia de diciembre). Por eso, antes de comparar, **confirma en DevTools a qué servidor está apuntando el navegador** (cada puerto/origen usa una caché aparte).

### Qué debes hacer ahora

1. Recarga el navegador en `http://localhost:9111/` (o el puerto que esté usando tu dev server).
2. Si usas HMR, el cambio debería aplicarse solo; si no, detén y vuelve a iniciar `npm run dev`.
3. En Firefox DevTools, inspecciona un `<i class="material-icons">` y confirma que el **computed `font-family`** sea `Material Icons` y que ya no muestre `Gotham Regular`.
4. Verifica que ahora se vea el glifo del ícono en lugar del texto (ej. "school") o de un cuadro vacío.

También dejé un resumen técnico guardado en `D:\proyectos\renacer\ICONOS-FIX-RESUMEN.md`.

¿Quieres que revise también los otros conjuntos de íconos (MDI, FontAwesome, etc.) o que aplique el `iconSet` explícito en `quasar.config.js`?