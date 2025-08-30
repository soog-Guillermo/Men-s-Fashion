# Explicación Técnica del Proyecto

## 3.1. Diseño Responsivo
Se aplicó el concepto de **viewport** usando la meta etiqueta en el `<head>` y se emplearon **media queries** en el CSS para adaptar el diseño a diferentes dispositivos. Los textos e imágenes son fluidos y se ajustan al tamaño de pantalla.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

```css
@media (max-width: 768px) {
  .productos-grid {
    grid-template-columns: 1fr;
  }
}
```

**Evidencia:** Las imágenes y textos se adaptan correctamente en móvil, tablet y escritorio.

## 3.2. Flexbox
Se utilizó Flexbox en el menú de navegación y en el formulario de contacto para lograr alineación y distribución flexible.

```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.contacto-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
```

**Justificación:** Flexbox facilita la alineación horizontal y vertical de los elementos del menú y el formulario.

## 3.3. Grid Layout
Se usó CSS Grid para la sección de productos, permitiendo una distribución adaptable y ordenada.

```css
.productos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}
```

**Wireframe:**

```
+-------------------------------+
| Producto | Producto | Producto|
+-------------------------------+
```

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

