/**
 * BioNav GPS Marino - Configuración de Perfiles, Códigos y Exportación
 * Archivo independiente para manejo de contextos de muestreo, etiquetas rápidas y códigos cortos.
 */

const PERFILES_MUESTREO = {
  costero: {
    label: "Costero",
    defaultPrefix: "BEN",
    categorias: [
      { id: "bentonico", label: "Muestreo bentónico / Intermareal", prefix: "BEN", color: "#059669", gpxSym: "Flag, Green", iconChar: "★" },
      { id: "basura", label: "Basura marina / Plásticos", prefix: "PLA", color: "#9333ea", gpxSym: "Trash", iconChar: "♻" },
      { id: "oceanografia", label: "Oceanografía / CTD / TSM", prefix: "CTD", color: "#0284c7", gpxSym: "Buoy, White", iconChar: "≈" },
      { id: "peligro", label: "Peligro / Rompiente / Obstáculo", prefix: "PEL", color: "#dc2626", gpxSym: "Skull and Crossbones", iconChar: "▲" }
    ],
    prefixByChip: {
      "Intermareal arenoso": "BEN",
      "Intermareal rocoso": "BEN",
      "Zona de resurgencia": "CTD",
      "Orilla / Berma": "PER",
      "Basura marina": "PLA"
    },
    chips: [
      "Intermareal arenoso",
      "Intermareal rocoso",
      "Zona de resurgencia",
      "Orilla / Berma",
      "Basura marina"
    ]
  },
  marino_pesca: {
    label: "Marino / Pesca",
    defaultPrefix: "LAN",
    categorias: [
      { id: "caladero", label: "Caladero / Lance / Observación", prefix: "LAN", color: "#4f46e5", gpxSym: "Anchor", iconChar: "⚓" },
      { id: "oceanografia", label: "Oceanografía / CTD / TSM", prefix: "CTD", color: "#0284c7", gpxSym: "Buoy, White", iconChar: "≈" },
      { id: "fauna", label: "Avistamiento fauna", prefix: "FAU", color: "#d97706", gpxSym: "Animal Tracks", iconChar: "◈" },
      { id: "peligro", label: "Peligro / Rompiente / Obstáculo", prefix: "PEL", color: "#dc2626", gpxSym: "Skull and Crossbones", iconChar: "▲" }
    ],
    prefixByChip: {
      "Zona de pesca / Cala": "LAN",
      "Zona de bajeríos": "PEL",
      "Lance / Red": "LAN",
      "Avistamiento": "FAU",
      "Puerto / Desembarque": "EST"
    },
    chips: [
      "Zona de pesca / Cala",
      "Zona de bajeríos",
      "Lance / Red",
      "Avistamiento",
      "Puerto / Desembarque"
    ]
  },
  evaluaciones: {
    label: "Evaluaciones / Monitoreos",
    defaultPrefix: "EVA",
    categorias: [
      { id: "evaluacion", label: "Estación de evaluación", prefix: "EVA", color: "#059669", gpxSym: "Flag, Green", iconChar: "★" },
      { id: "monitoreo", label: "Estación de monitoreo / Transecto", prefix: "MON", color: "#0d9488", gpxSym: "Waypoint", iconChar: "◎" },
      { id: "banco", label: "Banco natural / Evaluación poblacional", prefix: "BNC", color: "#0052cc", gpxSym: "Flag, Blue", iconChar: "◆" },
      { id: "basura", label: "Basura marina / Plásticos", prefix: "PLA", color: "#9333ea", gpxSym: "Trash", iconChar: "♻" }
    ],
    prefixByChip: {
      "Estación de evaluación": "EVA",
      "Submareal": "EVA",
      "Submareal somero": "EVA",
      "Intermareal": "MON",
      "Fondo duro": "BNC",
      "Fondo blando": "BNC",
      "Fondo mixto": "MON"
    },
    chips: [
      "Estación de evaluación",
      "Submareal",
      "Submareal somero",
      "Intermareal",
      "Fondo duro",
      "Fondo blando",
      "Fondo mixto"
    ]
  },
  cuenca: {
    label: "Cuenca / Fauna",
    defaultPrefix: "FAU",
    categorias: [
      { id: "fauna", label: "Avistamiento fauna", prefix: "FAU", color: "#d97706", gpxSym: "Animal Tracks", iconChar: "◈" },
      { id: "cuenca_est", label: "Desembocadura / Cuenca / Estuario", prefix: "EST", color: "#0284c7", gpxSym: "Buoy, White", iconChar: "≈" },
      { id: "basura", label: "Basura marina / Plásticos", prefix: "PLA", color: "#9333ea", gpxSym: "Trash", iconChar: "♻" }
    ],
    prefixByChip: {
      "Cerca al cauce": "EST",
      "Desembocadura": "EST",
      "Ribera / Bosque": "FAU",
      "Refugio / Puente": "FAU",
      "Red / Acústica": "MON"
    },
    chips: [
      "Cerca al cauce",
      "Desembocadura",
      "Ribera / Bosque",
      "Refugio / Puente",
      "Red / Acústica"
    ]
  },
  general: {
    label: "General",
    defaultPrefix: "WPT",
    categorias: [
      { id: "bentonico", label: "Muestreo bentónico / Intermareal", prefix: "BEN", color: "#059669", gpxSym: "Flag, Green", iconChar: "★" },
      { id: "basura", label: "Basura marina / Plásticos", prefix: "PLA", color: "#9333ea", gpxSym: "Trash", iconChar: "♻" },
      { id: "oceanografia", label: "Oceanografía / CTD / TSM", prefix: "CTD", color: "#0284c7", gpxSym: "Buoy, White", iconChar: "≈" },
      { id: "fauna", label: "Avistamiento fauna", prefix: "FAU", color: "#d97706", gpxSym: "Animal Tracks", iconChar: "◈" },
      { id: "caladero", label: "Caladero / Lance / Observación", prefix: "LAN", color: "#4f46e5", gpxSym: "Anchor", iconChar: "⚓" },
      { id: "peligro", label: "Peligro / Rompiente / Obstáculo", prefix: "PEL", color: "#dc2626", gpxSym: "Skull and Crossbones", iconChar: "▲" }
    ],
    prefixByChip: {
      "Punto de control": "WPT",
      "Muestreo": "MON",
      "Referencia": "WPT",
      "Observación": "WPT",
      "Ruta": "PER"
    },
    chips: [
      "Punto de control",
      "Muestreo",
      "Referencia",
      "Observación",
      "Ruta"
    ]
  }
};

const PREFIJOS_POR_CATEGORIA = {
  "Muestreo bentónico / Intermareal": "BEN",
  "Basura marina / Plásticos": "PLA",
  "Línea de costa / Perfil": "PER",
  "Caladero / Lance / Observación": "LAN",
  "Oceanografía / CTD / TSM": "CTD",
  "Peligro / Rompiente / Obstáculo": "PEL",
  "Estación de evaluación": "EVA",
  "Estación de monitoreo / Transecto": "MON",
  "Banco natural / Evaluación poblacional": "BNC",
  "Avistamiento fauna": "FAU",
  "Avistamiento de fauna": "FAU",
  "Desembocadura / Cuenca / Estuario": "EST"
};

const STORAGE_PERFIL_KEY = "bionav_perfil_activo";

function obtenerPerfilGuardado() {
  const guardado = localStorage.getItem(STORAGE_PERFIL_KEY);
  return guardado && PERFILES_MUESTREO[guardado] ? guardado : "costero";
}

function guardarPerfilActivo(perfilKey) {
  if (PERFILES_MUESTREO[perfilKey]) {
    localStorage.setItem(STORAGE_PERFIL_KEY, perfilKey);
  }
}

function resolverPrefijoCorto(perfilKey, pista = "") {
  const perfil = PERFILES_MUESTREO[perfilKey] || PERFILES_MUESTREO.general;
  const texto = String(pista || "").trim();

  if (texto) {
    if (perfil.prefixByChip && perfil.prefixByChip[texto]) {
      return perfil.prefixByChip[texto].slice(0, 3).toUpperCase();
    }
    if (PREFIJOS_POR_CATEGORIA[texto]) {
      return PREFIJOS_POR_CATEGORIA[texto].slice(0, 3).toUpperCase();
    }
    const lower = texto.toLowerCase();
    if (lower.includes("evaluaci")) return "EVA";
    if (lower.includes("monitore") || lower.includes("transect")) return "MON";
    if (lower.includes("banco") || lower.includes("poblacion")) return "BNC";
    if (lower.includes("bentón") || lower.includes("benton") || lower.includes("intermareal")) return "BEN";
    if (lower.includes("plást") || lower.includes("plast") || lower.includes("basura")) return "PLA";
    if (lower.includes("caladero") || lower.includes("lance")) return "LAN";
    if (lower.includes("ctd") || lower.includes("tsm") || lower.includes("oceanograf")) return "CTD";
    if (lower.includes("peligro") || lower.includes("rompiente") || lower.includes("bajer")) return "PEL";
    if (lower.includes("fauna") || lower.includes("avistamient")) return "FAU";
    if (lower.includes("cuenca") || lower.includes("desembocadura") || lower.includes("cauce")) return "EST";
  }

  return (perfil.defaultPrefix || "WPT").slice(0, 3).toUpperCase();
}

function sugerirCodigoWaypoint(perfilKey, pista = "", puntosExistentes = []) {
  const prefijo = resolverPrefijoCorto(perfilKey, pista);
  const patron = new RegExp(`^${prefijo}[-_](\\d+)$`, "i");
  let maxCorrelativo = 0;

  (puntosExistentes || []).forEach((wp) => {
    const candidato = String(wp?.nombre ?? wp?.codigo ?? wp?.name ?? wp?.id ?? "").trim();
    const match = candidato.match(patron);
    if (match) {
      const numero = parseInt(match[1], 10);
      if (Number.isFinite(numero) && numero > maxCorrelativo) {
        maxCorrelativo = numero;
      }
    }
  });

  const siguiente = String(maxCorrelativo + 1).padStart(2, "0");
  return `${prefijo}-${siguiente}`;
}

function enriquecerPuntoConMuestreo(puntoBase, { perfilKey, etiquetas, comentarios }) {
  const clave = PERFILES_MUESTREO[perfilKey] ? perfilKey : "general";
  const config = PERFILES_MUESTREO[clave];
  const listaEtiquetas = Array.from(new Set((etiquetas || []).map((t) => String(t).trim()).filter(Boolean)));

  return {
    ...puntoBase,
    perfil_id: clave,
    perfil: config.label,
    etiquetas: listaEtiquetas,
    etiqueta_texto: listaEtiquetas.join(" + "),
    comentarios: (comentarios || "").trim()
  };
}

function escaparCSV(valor) {
  const texto = valor === null || valor === undefined ? "" : String(valor);
  return `"${texto.replace(/"/g, '""')}"`;
}

function escaparXML(valor) {
  const texto = valor === null || valor === undefined ? "" : String(valor);
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function exportarPuntosCSV(puntos) {
  const encabezados = [
    "id",
    "nombre",
    "latitud",
    "longitud",
    "altitud_m",
    "precision_m",
    "fecha",
    "hora",
    "perfil_id",
    "perfil",
    "etiquetas",
    "comentarios"
  ];

  const filas = (puntos || []).map((p) =>
    [
      escaparCSV(p.id),
      escaparCSV(p.nombre || ""),
      escaparCSV(p.lat ?? p.latitud ?? ""),
      escaparCSV(p.lon ?? p.longitud ?? ""),
      escaparCSV(p.altitud ?? p.altitud_m ?? ""),
      escaparCSV(p.precision_m ?? p.precision ?? ""),
      escaparCSV(p.fecha || ""),
      escaparCSV(p.hora || ""),
      escaparCSV(p.perfil_id || "general"),
      escaparCSV(p.perfil || "General"),
      escaparCSV(p.etiqueta_texto || (Array.isArray(p.etiquetas) ? p.etiquetas.join(" + ") : p.etiquetas || "")),
      escaparCSV(p.comentarios || "")
    ].join(",")
  );

  return [encabezados.join(","), ...filas].join("\n");
}

function exportarPuntosGeoJSON(puntos) {
  const features = (puntos || [])
    .filter((p) => {
      const lat = Number(p.lat ?? p.latitud);
      const lon = Number(p.lon ?? p.longitud);
      return Number.isFinite(lat) && Number.isFinite(lon);
    })
    .map((p) => {
      const lat = Number(p.lat ?? p.latitud);
      const lon = Number(p.lon ?? p.longitud);
      const alt = p.altitud ?? p.altitud_m;
      const coords = alt !== undefined && alt !== null && alt !== "" && Number.isFinite(Number(alt))
        ? [lon, lat, Number(alt)]
        : [lon, lat];

      return {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: coords
        },
        properties: {
          id: p.id,
          nombre: p.nombre || "",
          altitud_m: alt ?? null,
          precision_m: p.precision_m ?? p.precision ?? null,
          fecha: p.fecha || "",
          hora: p.hora || "",
          perfil_id: p.perfil_id || "general",
          perfil: p.perfil || "General",
          etiquetas: Array.isArray(p.etiquetas)
            ? p.etiquetas
            : p.etiqueta_texto
              ? String(p.etiqueta_texto).split(" + ")
              : [],
          etiqueta_texto: p.etiqueta_texto || (Array.isArray(p.etiquetas) ? p.etiquetas.join(" + ") : ""),
          comentarios: p.comentarios || ""
        }
      };
    });

  return JSON.stringify(
    {
      type: "FeatureCollection",
      features
    },
    null,
    2
  );
}

function exportarPuntosGPX(puntos) {
  const waypoints = (puntos || [])
    .filter((p) => {
      const lat = Number(p.lat ?? p.latitud);
      const lon = Number(p.lon ?? p.longitud);
      return Number.isFinite(lat) && Number.isFinite(lon);
    })
    .map((p) => {
      const lat = Number(p.lat ?? p.latitud);
      const lon = Number(p.lon ?? p.longitud);
      const nombre = escaparXML(p.nombre || p.id || "Punto");
      const perfil = escaparXML(p.perfil || "General");
      const etiqStr = p.etiqueta_texto || (Array.isArray(p.etiquetas) ? p.etiquetas.join(" + ") : "");
      const descCombinada = escaparXML([etiqStr, p.comentarios].filter(Boolean).join(" | "));
      const altVal = p.altitud ?? p.altitud_m;
      const eleTag =
        altVal !== undefined && altVal !== null && altVal !== "" && Number.isFinite(Number(altVal))
          ? `\n    <ele>${Number(altVal)}</ele>`
          : "";
      const timeTag =
        p.fecha && p.hora
          ? `\n    <time>${escaparXML(`${p.fecha}T${p.hora}`)}</time>`
          : "";

      return [
        `  <wpt lat="${lat}" lon="${lon}">${eleTag}${timeTag}`,
        `    <name>${nombre}</name>`,
        `    <type>${perfil}</type>`,
        `    <desc>${descCombinada}</desc>`,
        `  </wpt>`
      ].join("\n");
    })
    .join("\n");

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<gpx version="1.1" creator="BioNav GPS Marino">`,
    waypoints,
    `</gpx>`
  ].join("\n");
}
