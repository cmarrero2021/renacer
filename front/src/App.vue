<template>
  <router-view />
</template>

<script setup>
defineOptions({
  name: "App",
});
</script>
<style>
/* Importar la fuente Gotham */
@font-face {
  font-family: 'Gotham Bold';
  src: url('fonts/gotham/Gotham-Bold.otf') format('opentype');
  font-weight: bold;
  font-style: normal;
}

@font-face {
  font-family: 'Gotham Medium';
  src: url('fonts/gotham/Gotham-Medium.otf') format('opentype');
  font-weight: 500;
  font-style: normal;
}

@font-face {
  font-family: 'Gotham Regular';
  src: url('fonts/gotham/Gotham-Regular.otf') format('opentype');
  font-weight: normal;
  font-style: normal;
}

* {
  font-family: 'Gotham Regular', sans-serif;
}

/* La regla universal (*) de arriba sobreescribia la fuente de los iconos
   (el <i> de Quasar tiene clases como "q-icon material-icons"), por lo que
   los iconos Material Icons se renderizaban con Gotham y no se veian.
   Estas reglas tienen mayor especificidad que (*) y forzan la fuente correcta. */
.q-icon.material-icons,
i.material-icons {
  font-family: 'Material Icons' !important;
}

h3 {
  font-family: 'Gotham Bold', sans-serif;
}
</style>
