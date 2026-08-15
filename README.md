# 🎟️ Generador de Posts AFORO

Genera imágenes verticales (1080×1920) para vender entradas de conciertos y eventos, en estilo **AFORO** — ideales para **Estados de WhatsApp, Instagram Stories y Facebook Stories**.

Crea **dos imágenes idénticas** a partir de tus datos:

- **Imagen A** → con el badge `COMISIONABLE`
- **Imagen B** → sin el badge `COMISIONABLE`

Nada más cambia entre ellas.

---

## 🚀 Cómo ejecutarlo

Es una página web que corre **100% en tu navegador**. No necesita internet, ni servidor, ni instalar nada.

### Opción 1 — Doble clic (la más fácil)

1. Abre la carpeta del proyecto.
2. Haz **doble clic** en **`Abrir-Generador.bat`** (o directamente en **`index.html`**).
3. Se abrirá en tu navegador por defecto. ¡Listo!

### Opción 2 — Abrir con un navegador específico

1. Clic derecho sobre **`index.html`**.
2. Elige **Abrir con** → Chrome / Edge / Firefox.

### Opción 3 — Desde la terminal (PowerShell)

```powershell
cd "C:\Users\Michael\Documents\GitHub\GeneradosBanners"
start index.html
```

> ✅ No se sube ninguna imagen a internet: todo se procesa en tu equipo.

---

## 📝 Cómo usarlo

1. **Sube 2 imágenes** — **arrastrando y soltando** el archivo sobre la zona, o haciendo clic para elegirlo:
   - **Banner del evento** (fondo vertical del artista).
   - **Plano de asientos** (con el asiento/zona marcado).

   > 🎚️ Debajo de cada imagen aparece un panel para **ajustarla**: **Zoom** y **posición** (horizontal ↔ y vertical ↕), con botón **Reiniciar**. La vista previa cambia **en vivo** mientras mueves los sliders.

   **Banner del evento:**
   - Por defecto se ajusta **al ancho completo** (100% = ancho lleno), así una imagen muy ancha muestra **todo su contenido**.
   - Puedes **reducirlo** bajando el zoom por debajo de 100% para que se vea completo.
   - **Fondo de los bordes** (cuando el banner no llena todo): elige **Negro**, **Color sólido**, **Degradado (2 colores)** o **Banner difuminado**.

2. **Llena los datos de la entrada**
   - Artista / Evento, Fecha, Fila.
   - **Recinto**: es un **dropdown**. Elige uno de la lista (definida en `config.js`) o escribe uno nuevo en **“Agregar recinto”** y pulsa **+**.
   - **Sección / Zona** (pill): se escribe **siempre en MAYÚSCULAS**. Si dejas **Asientos** vacío, se muestra solo la zona.

3. **Elige la línea grande**
   - `EXCELENTE UBICACIÓN`, `SUPER PRECIO` o `S/ precio`.

4. **Entrega y detalle**
   - Tipo de entrega: `ENTREGA PRESENCIAL`, `ENTREGA DIGITAL` o `ENTREGA QUENTRO`.
   - **Línea de detalle**: es una **multi-selección**. Toca los ítems que quieras (se numeran en orden y se unen con ` · `). Para agregar uno propio, escríbelo en el campo y pulsa **+** (o Enter). Los ítems predefinidos se editan en `config.js`.

5. **Estilo** (paneles **colapsables** — clic en el título para expandir/contraer):
   - **Tipografía y color**: fuente del post (default **Segoe UI**, editable en `config.js`; debe estar **instalada en tu PC**), color de acento, la **línea divisoria** (bajo artista · evento · fecha, con color y on/off) y el **marco guía**.
   - **Tamaño por bloque**: sliders independientes para Kicker, Título, Línea grande, Pills, Detalle y Tarjeta del plano.
   - **Posición**: mueve el **bloque de texto** ↕, y el **recuadro completo del plano** ↔ ↕ (todo el espacio, no solo la imagen).

   > 🔳 **Marco guía**: es un borde **solo referencial** para saber hasta dónde considerar los límites y el margen seguro. **No se incluye en la imagen descargada** — la descarga siempre sale limpia.

6. La vista previa se actualiza **en vivo** (el panel de imágenes queda **fijo/sticky** a la derecha, así no lo pierdes de vista al llenar los últimos campos). El botón **“↻ Actualizar vista previa”** fuerza un redibujado si lo necesitas.

7. **Descarga** cada imagen con su botón. Se guardan con nombre automático:
   - `myriam-hernandez-comisionable.jpg`
   - `myriam-hernandez-sincomision.jpg`

---

## ✅ Reglas de diseño que respeta (estilo AFORO)

- Kicker `ARTISTA · FECHA · RECINTO` **sin barra de acento**.
- Título de fila + pill de sección + pill de asientos **en la misma línea**.
- Misma línea grande en A y B.
- Primer pill de entrega **sólido**; `COMISIONABLE` con **borde**.
- Tarjeta del plano: **con borde** (sin header sólido), label **abajo** (`TUS ASIENTOS` / `TU ZONA`).
- **Sin footer**.
- A y B difieren **únicamente** en el badge `COMISIONABLE`.

---

## 📁 Archivos

| Archivo                 | Descripción                                              |
|-------------------------|---------------------------------------------------------|
| `index.html`            | La aplicación completa (HTML + CSS + JS).               |
| `config.js`             | Configuración editable: fuentes, tamaños, recintos, etc.|
| `Abrir-Generador.bat`   | Doble clic para abrir la app en el navegador.          |
| `README.md`             | Este archivo.                                           |

---

## ⚙️ Personalizar (`config.js`)

Abre `config.js` con el Bloc de notas para editar:

- **`fonts`** — lista de tipografías del selector (deben estar instaladas en tu PC).
- **`defaultFont`** — fuente por defecto (actualmente **"Segoe UI"**).
- **`weights`** — grosor por tipo de texto.
- **`sizes`** — tamaño por bloque por defecto (multiplicador).
- **`position`** — posición por defecto del texto y del recuadro del plano.
- **`guide`** — mostrar u ocultar el marco guía y su color.
- **`venues`** — recintos del dropdown.
- **`detailPresets`** — ítems predefinidos de la línea de detalle.

---

## 🖥️ Requisitos

- Un navegador moderno: **Chrome, Edge o Firefox** (cualquier versión reciente).
- Nada más. No requiere Node, Python ni conexión a internet.

---

## ❓ Problemas comunes

- **No aparece la imagen generada** → asegúrate de haber subido el **banner**. La vista previa se actualiza sola.
- **El texto se ve muy grande / se corta** → se ajusta solo, pero también puedes afinarlo con **Tamaño por bloque**.
- **El marco aparece en mi descarga** → no debería: el marco es solo referencial y la descarga siempre sale sin él.
- **Mi fuente no aparece en el selector** → agrégala en `config.js` (campo `fonts`). Debe estar **instalada en tu PC**.
- **El banner se ve cortado** → baja el **Zoom** del banner (menos de 100%) para verlo completo y elige un **Fondo de bordes**.
