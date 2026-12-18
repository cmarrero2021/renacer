# Iniciar servidor de desarrollo

## Paso 1: Verificar que los puertos 9110 y 9111 están libres

Los puertos 9110 y 9111 ya están libres. Los procesos que estaban usando esos puertos (PID 51056 y 44856) fueron terminados anteriormente.

## Paso 2: Levantar el servidor de desarrollo

En la carpeta del proyecto frontend:

```bash
cd D:\proyectos\renacer\front
npm run dev
```

El servidor se iniciará en el puerto **9111** (porque el 9110 estaba ocupado anteriormente). Verás algo como:

```
App • ⚠️  Setting port to closest one available: 9111
App • Running on http://127.0.0.1:9111
```

## Paso 3: Verificar que el backend está corriendo

El backend de `auth` debe estar corriendo en el puerto **4110**. Verifica que está activo:

```bash
# Verificar que el proceso está activo (PID 51056)
Get-Process -Id 51056 -ErrorAction SilentlyContinue | Select-Object Id, ProcessName

# O verifica que el puerto 4110 esté escuchando
Get-NetTCPConnection -State Listen -LocalPort 4110
```

Si no está corriendo, levántalo:

```bash
cd D:\proyectos\renacer\auth
node src\index.js
```

## Paso 4: Prueba final

Abre el navegador y ve a:

```
http://localhost:9111/
```

Haz clic en el ícono que no se veía antes (por ejemplo, el de la escuela o el de la escuela). **Debería verse correctamente** ahora.

## Próximos pasos

- Verifica en DevTools que el `<i class="material-icons">` tenga `font-family: Material Icons` en los estilos computados.
- Si ves que el ícono sigue sin aparecer, confirma que estás viendo el servidor correcto (9111, no 9110).
- Si quieres, podemos revisar otros íconos o configurar `iconSet` explícito en `quasar.config.js`.

## Recordatorio

- El usuario usa **npm** para el frontend de Rencam en `D:\proyectos\renacer\front`.
- Los íconos Material Icons se cargan desde `@quasar/extras/material-icons/material-icons.css`.
- La fuente `.woff2` se sirve correctamente desde `/node_modules/@quasar/extras/material-icons/web-font/...`.
- La regla CSS corregida en `App.vue` fuerza `font-family: 'Material Icons' !important` para `.q-icon.material-icons` y `i.material-icons`.

Cuando termines la prueba, copia y pega aquí el resultado.