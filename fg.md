# Explicación Técnica del Proyecto

## 3. Desarrollo del Proyecto (Actualizado)

### 3.1. Diseño Responsivo
- **Viewport:** Se mantiene la meta etiqueta para asegurar la correcta escala en dispositivos móviles.
- **Media Queries:** Se añadieron y mejoraron media queries en el CSS para adaptar la estructura de grids y flexbox en diferentes anchos de pantalla (`@media` para 1200px, 900px y 600px).
- **Evidencia:** 
  - La barra de beneficios, el header, las áreas de categorías, productos y footer se reorganizan automáticamente en columnas o filas según el dispositivo.
  - Los textos y las imágenes de productos y banners se ajustan fluidamente.
- **Ejemplo de código:**
  ```css
  @media (max-width: 900px) {
    .categories-area { grid-template-columns: 1fr 1fr; }
    .products-carousel { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 600px) {
    .categories-area, .products-carousel, .benefits-area { grid-template-columns: 1fr; }
  }
  ```
- **Capturas:** (Agregar capturas de pantalla de móvil, tablet y escritorio).

### 3.2. Flexbox
- **Uso:** 
  - En `.top-benefits`, `.header-content`, `.footer-top`, `.footer-links`, `.footer-social`, `.newsletter-form` y `.quick-access` para alineación y distribución flexible.
- **Justificación:** Permite que los elementos se distribuyan y alineen de forma adaptable, facilitando la responsividad.
- **Fragmento de código:**
  ```css
  .header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .footer-top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 2rem;
  }
  ```
- **Capturas:** (Agregar capturas mostrando menú, footer y formularios en diferentes dispositivos).

### 3.3. Grid Layout
- **Uso:** 
  - `.main-grid` define el layout principal con `grid-template-areas` para header, main y footer.
  - `.categories-area`, `.products-carousel`, `.benefits-area` usan grid para distribuir tarjetas y productos.
- **Descripción:**
  - El layout principal se estructura así:
    ```
    +----------------------+
    |   header-area        |
    +----------------------+
    |   main-area          |
    +----------------------+
    |   footer-area        |
    +----------------------+
    ```
  - Las áreas de productos y categorías usan grids adaptativos.
- **Ejemplo de código:**
  ```css
  .main-grid {
    display: grid;
    grid-template-areas:
      "header-area"
      "main-area"
      "footer-area";
    grid-template-rows: auto 1fr auto;
    min-height: 100vh;
  }
  .categories-area {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem;
  }
  ```
- **Framework CSS:** Se sigue usando **Bootstrap** para componentes como el carrusel, botones y formularios, combinando con CSS propio para mayor personalización.

## Frameworks CSS
Se utilizó **Bootstrap** para el menú, botones y formularios, acelerando el desarrollo y asegurando compatibilidad cross-browser.

- **Más útil en:** Menú responsivo y estilos de formularios.
- **¿Qué se hubiera hecho a mano?** Sin Bootstrap, habría que crear media queries, estilos de botones y formularios desde cero.

## Información clave sobre Men’s Fashion Box
- **Historia:** Fundada en 2015 como "caja de moda" con accesorios. Evolucionó a joyería masculina moderna (acero, plata, cuero).
- **Productos:** Relojes, anillos, aretes, collares, pulseras, gafas de sol, dijes, piercings, etc.
- **Presencia física:** Tiendas en Lima: Miraflores, Galería Norte, Mall del Sur, Real Plaza Centro Cívico.
- **Expansión online:** Durante la pandemia, la tienda online creció de 5–8 a 30 pedidos diarios.
- **Ingresos:** Crecimiento del 20% en 2020, llegando a S/ 1 millón.

