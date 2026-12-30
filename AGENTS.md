# Marca Yimall

> **Fuente única de la verdad para agentes de IA.** Las instrucciones se editan solo aquí. `CLAUDE.md` únicamente importa este archivo: no le añadas contenido.

Este repositorio (`yimall-co/ym-branding`) guarda la identidad visual de Yimall y se monta como submódulo en `docs/brand/` dentro del repositorio principal.

## Contexto

- **Qué es Yimall:** una suite tecnológica de servicios y productos digitales. Vende software a la medida, creación de contenido (incluye video) y marketing.
- **Idea central:** un *mall* es un solo lugar con muchos especialistas.
- **Productos:** tienen nombre, logo y acento propios, y siempre muestran su vínculo con Yimall, como Instagram con Meta. Las plataformas internas, como el Identity Provider, no son productos: usan la marca Yimall.
- **El símbolo tiene tres piezas:** la base es software (*construir*), el bloque central es contenido y video (*contar*) y el arco es marketing (*vender*).
- **Yimall ya no se presenta como un marketplace.** El marketplace será uno de sus productos y tendrá nombre propio cuando empiece su desarrollo.
- **Próximo uso de la marca:** una landing page que será el punto de partida de ventas y también un portafolio.

## Qué leer

| Archivo | Cuándo leerlo |
| --- | --- |
| [`DESIGN.md`](DESIGN.md) | **Siempre, antes de diseñar, escribir textos o modificar un recurso.** Es la referencia principal: valores, reglas, decisiones y pendientes. |
| [`README.md`](README.md) | Para ubicar un archivo o elegir la versión del logo. |
| [`web/README.md`](web/README.md) | Para instalar favicon, íconos, imagen para redes y fuentes en un sitio o aplicación. |
| [`manual/source/README.md`](manual/source/README.md) | Para modificar y volver a exportar el manual, la lámina de color, la imagen para redes o los mockups hechos en HTML. |
| `docs/audit/AUDIT-002-marca-y-sistema-visual.md` | Para conocer los hallazgos y el plan de acción. Está en el repositorio principal, no en este. |

El [manual en PDF](manual/yimall-essential-brand-manual.pdf) presenta estas reglas a clientes y proveedores. Si difiere de `DESIGN.md`, prevalece `DESIGN.md` y se corrige el manual.

## Reglas no negociables

- **No hacer commit.** Todo cambio realizado requiere revisión y aprobación humana.
- **Respetar el estado de cada regla de `DESIGN.md`:** *Decision* y *Manual* son vinculantes; *Observed* y *Proposed* están abiertas a cambios. Solo el dueño de la marca convierte una propuesta en decisión.
- **No redibujar ni reescribir el logo.** Usar los archivos oficiales. Las letras «mall» son un dibujo propio, no una tipografía.
- **No poner mango en el logo oficial.** Solo una ilustración o animación puede encender el bloque central.
- **No inventar datos:** ni clientes, cifras o testimonios, ni nombres de productos, ni el CMYK del mango. Los ejemplos se rotulan como muestra.
- **No publicar nada de `mockups/marketplace/`** ni usar sus textos para presentar la empresa.
- **Usar solo los datos oficiales:** `yimall.co` y `hola@yimall.co`. Los dominios y correos de piezas anteriores no son válidos.

## Mantener todo alineado

Primero se cambia `DESIGN.md` y después lo que depende de él, en la misma entrega:

| Si cambia | Actualizar también |
| --- | --- |
| Un color | `manual/source/kit.css`, `kit.js` y las demás fuentes HTML; lámina de color, manual, logos e íconos afectados |
| La forma del logo | Los SVG y PNG de `primary-logo/`, `logo-versions/` e `isotype/`; `web/`; los trazados de `manual/source/kit.js`; manual, mockups y las aplicaciones que incrustan el logo |
| La línea de apertura o la voz | `manual/source/kit.js`, manual, `web/social-image.png`, su texto alternativo en `web/README.md` y los mockups |
| El dominio o el correo | `README.md`, manual, mockups, imagen para redes y `web/README.md` |
| Una decisión o un pendiente | Las tablas *Brand Decisions* y *Pending Work* de `DESIGN.md` y, desde el repositorio principal, la auditoría |

Este archivo no repite valores ni medidas de `DESIGN.md`. Al añadir una regla de diseño, va allí.

## Datos técnicos que no se ven a simple vista

- **Logos:** los SVG y PNG están recortados al dibujo, sin margen. El área de seguridad se añade en la composición. Todas las versiones de color de un logo comparten la misma geometría, y los PNG miden 2160 px en su lado mayor.
- **Orden de los trazados del símbolo:** en los SVG de `isotype-*`, el primero es el arco, el segundo la base y el tercero el bloque central. Sirve para animar o colorear cada pieza.
- **Nombres:** `light-purple` en un archivo es el morado medio. `*-gradient` son las versiones con degradado, y cada SVG tiene un `id` de degradado único para poder incrustar varios en una página.
- **Color base:** los SVG de un solo color definen `fill` en la etiqueta `<svg>`, no en cada trazado.
- **Favicon:** usa el elemento distintivo, porque el símbolo completo no se lee por debajo de 24 px.
- **Mockups con fuente:** `website`, `social-video` y `campaign-poster` salen de `manual/source/mockups.html`. Los demás son fotografías retocadas y no tienen fuente editable.
- **Datos de muestra en los mockups:** «Laura Martínez», su cargo y su teléfono no son reales.

## Convenciones

- **Idioma:** `DESIGN.md`, los `README.md` y los nombres de archivo van en inglés. El manual, los textos de marca y este archivo van en español. Los textos para clientes tratan de «tú».
- **Archivos y carpetas:** `kebab-case`. `AGENTS.md`, `CLAUDE.md`, `DESIGN.md` y `README.md` conservan su nombre estándar.
- **Commits:** los hace una persona, con formato *Conventional Commits* en inglés y sin atribución a la IA.
- **Entrega del submódulo:** primero se integra el cambio en este repositorio mediante una rama y un *pull request* a `main`. Después se actualiza la referencia a `docs/brand` en el repositorio principal.

## Antes de dar una tarea por terminada

1. Revisar `DESIGN.md`: `npx @google/design.md lint DESIGN.md`. Se espera 0 errores; la advertencia por `outline-subtle` sin uso es conocida.
2. Exportar de nuevo lo que cambió y **mirarlo** a tamaño real: textos cortados, elementos encimados, contraste y logos deformados.
3. Comprobar que el manual y los mockups no contengan dominios anteriores ni textos del marketplace.
4. Verificar que los enlaces de los archivos Markdown funcionen.
5. Actualizar *Pending Work* en `DESIGN.md` y las tablas de los `README.md` si se añadieron, movieron o retiraron archivos.
6. Informar qué cambió, qué se verificó y qué quedó pendiente.

## Pendientes

Los de producción están en [`DESIGN.md`](DESIGN.md#pending-work). Estos dependen del dueño de la marca:

- Consultar la disponibilidad del nombre en la SIC, con un abogado que confirme las clases.
- Reunir de tres a cinco trabajos reales para el portafolio.
- Aprobar o ajustar las reglas *Proposed*. Entre ellas, que el degradado claro del logo termine en `#C4B5E0`, un color aprobado solo para interfaces.
- Dar nombre al marketplace cuando empiece su desarrollo.
- Definir la licencia de los recursos de marca.
