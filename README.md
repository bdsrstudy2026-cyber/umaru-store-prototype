# Umaru Store · Prototipo HTML

Sitio web de **Umaru Store**, una tienda de ropa aesthetic y oversize. Es el prototipo estático hecho con HTML, CSS y JavaScript, antes de migrarlo a React ([umaru-store-react](https://github.com/bdsrstudy2026-cyber/umaru-store-react)).

> **Demo:** [https://bdsrstudy2026-cyber.github.io/umaru-store-prototype/](https://bdsrstudy2026-cyber.github.io/umaru-store-prototype/)

---

## Capturas

| Inicio | Tipo de prenda | Armá tu outfit |
| --- | --- | --- |
| ![Inicio](docs/imgs/Inicio.jpeg) | ![Tipo de prenda](docs/imgs/tipo-de-prenda.png) | ![Armá tu outfit](docs/imgs/arma-tu-outfit.png) |

<!-- Sube tus capturas a docs/imgs/ y ajusta estos nombres, respetando mayúsculas y extensión -->

---

## Páginas

| Página | Contenido |
| --- | --- |
| `index.html` | Inicio con carrusel de destacados y accesos a cada sección |
| `pages/genero.html` | Ropa para mujer, hombre y niños |
| `pages/tipo_de_prenda.html` | Catálogo en tarjetas: busos, camisas oversize, pantalones y outfits completos |
| `pages/closet.html` | Colección anterior: camisas, busos y productos de temática anime |
| `pages/arma_tu_outfit.html` | Carrusel interactivo de zapatillas con tarjetas de detalle |
| `pages/contactanos.html` | Contacto por Instagram, Facebook y WhatsApp |

---

## Características

- Diseño **responsive** con menú desplegable para móvil (se cierra con Escape o al elegir una opción).
- **Accesibilidad:** enlace "Saltar al contenido", etiquetas `aria` en el menú y los controles, textos alternativos descriptivos en las imágenes y respeto a `prefers-reduced-motion`.
- **Carrusel de inicio** con Bootstrap (3 slides, indicadores y controles anterior/siguiente).
- **Carrusel de "Armá tu outfit"** hecho solo con CSS (inputs de tipo radio), navegable con las flechas del teclado o tocando cada tarjeta.
- Paleta naranja `#ef8958` y tipografía Urbanist (Google Fonts).
- Imágenes con dimensiones definidas y carga diferida (`loading="lazy"`).

---

## Tecnologías

| Capa | Tecnología |
| --- | --- |
| Estructura | HTML5 semántico |
| Estilos | CSS3 propio (`css/style.css`) y Bootstrap 4.4.1 (carrusel del inicio) |
| Lógica | JavaScript (`js/menu.js`, menú móvil) y jQuery/Popper, que requiere el carrusel de Bootstrap |
| Iconos y fuentes | Font Awesome 6 y Google Fonts (Urbanist) |
| Despliegue | GitHub Pages |

---

## Estructura del proyecto

```
umaru-store-prototype/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── menu.js
├── icons/                # Icono del menú
├── imagenes-entrega1/    # Imágenes del sitio y logo
├── pages/                # Resto de páginas del sitio
├── docs/imgs/            # Capturas para este README
└── README.md
```

---

## Cómo ejecutarlo

No necesita instalación ni dependencias.

1. **En línea:** abre la demo.
2. **En local:**

```bash
git clone https://github.com/bdsrstudy2026-cyber/umaru-store-prototype.git
cd umaru-store-prototype
```

Abre `index.html` en el navegador, o usa **Live Server** en VS Code (clic derecho sobre `index.html` → *Open with Live Server*).

---

## Alcance y limitaciones

Es un prototipo de presentación, no una tienda funcional:

- No hay carrito de compras ni pasarela de pago. Los iconos de las tarjetas de "Armá tu outfit" son decorativos y el botón **Detalles** lleva a la página de contacto.
- Los enlaces de Instagram, Facebook y WhatsApp apuntan a las páginas generales de cada red.
- Los productos y descripciones se escribieron directamente en el HTML, sin base de datos.

La versión con estado y datos separados del diseño es [umaru-store-react](https://github.com/bdsrstudy2026-cyber/umaru-store-react).

---

## Qué aprendí

- Maquetar un sitio de varias páginas con HTML semántico y CSS adaptable a móvil.
- Combinar Bootstrap con estilos propios y escribir un carrusel solo con CSS.
- Aplicar buenas prácticas de accesibilidad y rendimiento.
- Publicar un sitio estático en GitHub Pages.

---

## Autor

**Brayan Dario Sierra Ramírez** · Tecnólogo en Análisis y Desarrollo de Software (SENA, en curso) · [GitHub](https://github.com/bdsrstudy2026-cyber)
