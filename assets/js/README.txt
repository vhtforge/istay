# Documentación JavaScript – Depa Centro

## Propósito
Este archivo contiene las funciones de interacción de la página web de Depa Centro.

## Funcionalidades

### 1. Menú de navegación
- Controla la apertura y cierre del menú en dispositivos móviles.
- Permite cerrar el menú al seleccionar una opción.
- Permite cerrarlo mediante la tecla Escape.
- Actualiza el atributo `aria-expanded` para mejorar la accesibilidad.

### 2. Galería de fotografías
- Permite ampliar las fotografías al seleccionarlas.
- Permite navegar entre las imágenes disponibles.
- Permite cerrar el visor mediante la tecla Escape o los controles correspondientes.
- Actualiza la información alternativa de la imagen mostrada.

### 3. Año del pie de página
Actualiza automáticamente el año mostrado en el copyright para evitar modificaciones manuales cada año.

## Elementos que no requieren JavaScript
- Las preguntas frecuentes utilizan el elemento HTML nativo `<details>`.
- El desplazamiento suave entre secciones se controla mediante CSS.

## Mantenimiento
- Si se cambia el nombre de una clase o identificador en HTML, verificar si JavaScript depende de ese mismo elemento.
- Al agregar o eliminar fotografías, comprobar que la galería las reconozca correctamente.
- Evitar agregar librerías externas cuando una función sencilla pueda resolverse con JavaScript nativo.
- Probar las interacciones tanto en computadora como en dispositivos móviles.

## Dependencias
JavaScript nativo (Vanilla JavaScript). No requiere frameworks ni librerías externas.
