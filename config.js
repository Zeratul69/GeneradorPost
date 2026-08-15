/* ============================================================
   CONFIGURACIÓN DE ESTILOS — Generador de Posts AFORO
   ------------------------------------------------------------
   Edita este archivo para elegir las fuentes que quieres usar.
   Los nombres deben coincidir EXACTAMENTE con los de las
   fuentes instaladas en tu PC (los que ves en Word / Photoshop).

   - fonts:       lista que aparecerá en el selector "Tipografía".
   - defaultFont: la fuente seleccionada al abrir la app.
   - weights:     grosor por tipo de texto (si tu fuente no tiene
                  ese peso, el navegador usa el más cercano).
                  100=fino · 400=normal · 700=negrita · 800/900=extra.
   ============================================================ */

window.AFORO_CONFIG = {
  fonts: [
    "system-ui",          // fuente del sistema (siempre disponible)
    "Arial",
    "Arial Black",
    "Segoe UI",
    "Tahoma",
    "Verdana",
    "Impact",
    "Georgia",
    "Times New Roman",
    "Trebuchet MS",
    // --- Agrega abajo las de tu librería (deben estar instaladas) ---
    "Montserrat",
    "Poppins",
    "Bebas Neue",
    "Oswald",
    "Anton",
    "Roboto",
    "Roboto Condensed",
    "Barlow",
    "Teko"
  ],

  defaultFont: "Segoe UI",

  /* Recintos disponibles en el dropdown. Agrega los tuyos aquí (mayúsculas).
     También puedes añadirlos en la app con el campo "Agregar recinto". */
  venues: [
    "PARQUE DE LA EXPOSICIÓN",
    "COSTA 21",
    "ARENA PERÚ",
    "ESTADIO NACIONAL",
    "GRAN TEATRO NACIONAL",
    "TEATRO PERUANO JAPONÉS",
    "EXPLANADA COSTA VERDE",
    "JOCKEY CLUB DEL PERÚ",
    "MUELLE UNO"
  ],

  weights: {
    title:  800,   // FILA 2
    large:  800,   // EXCELENTE UBICACIÓN
    pill:   700,   // pills (PLATINUM, ENTREGA PRESENCIAL, ...)
    kicker: 700,   // ARTISTA · FECHA · RECINTO
    detail: 400,   // línea de detalle y textos del plano
    card:   800    // TUS ASIENTOS / TU ZONA
  },

  /* Tamaño POR BLOQUE (multiplicador; 1 = tamaño normal, 1.2 = 20% más grande).
     Son los valores POR DEFECTO al abrir la app; luego los ajustas con sliders. */
  sizes: {
    kicker: 1,
    title:  1,
    large:  1,
    pill:   1,
    detail: 1,
    card:   1
  },

  /* Posición POR DEFECTO (en px). panelY mueve todo el texto ↕;
     cardX/cardY mueven el recuadro del plano. */
  position: {
    panelY: 0,
    cardX:  0,
    cardY:  0
  },

  /* Marco/guía para ver los límites (no se incluye en la imagen descargada). */
  guide: {
    show:  true,
    color: "#ffffff"
  },

  /* Línea divisoria bajo el kicker (artista · evento · fecha). */
  divider: {
    show:      true,
    color:     "#ffffff",
    thickness: 3          // grosor en px
  },

  /* Ítems predefinidos para la "Línea de detalle".
     Puedes editarlos, quitarlos o agregar los tuyos.
     En la app también puedes añadir más sobre la marcha. */
  detailPresets: [
    "Entrada física numerada",
    "Pago contraentrega",
    "Entrega inmediata",
    "Boleto original 100% verificado",
    "Transferencia digital oficial",
    "Vía Quentro",
    "Zona preferencial",
    "Ubicación garantizada"
  ]
};
