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
```[cite: 11]

---

### 2. Archivo `index_3.html` completo

```html
<!DOCTYPE html>
<html lang="es" data-theme="day">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <meta name="theme-color" content="#0052cc" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <title>BioNav GPS Marino — Aldrin Monroy Rospigliosi · Ilo - Perú</title>

  <link rel="manifest" href="./manifest.webmanifest" />
  <link rel="icon" type="image/svg+xml" href="./icon.svg" />
  <link rel="apple-touch-icon" href="./icon-192.png" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.css" />

  <style>
    :root {
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      --font-mono: ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, "Liberation Mono", monospace;

      --bg-screen: #eef3f1;
      --bg-panel: #ffffff;
      --bg-panel-alt: #e3ebe8;
      --bg-lcd: #dce7e3;
      --border-strong: #0c1924;
      --border-subtle: #9cb0bd;
      --text-primary: #07121a;
      --text-secondary: #2d4454;
      --text-muted: #516877;

      --accent-blue: #0052cc;
      --accent-blue-text: #ffffff;
      --accent-orange: #ea580c;
      --accent-green: #059669;
      --accent-amber: #d97706;
      --accent-red: #dc2626;
      --accent-cyan: #0284c7;

      --btn-bg: #f8fafc;
      --btn-border: #0c1924;
      --btn-shadow: #0c1924;
      --tile-filter: contrast(1.04) saturate(1.05);
      --overlay-backdrop: rgba(7, 18, 26, 0.65);
    }

    html[data-theme="night"] {
      --bg-screen: #080a0c;
      --bg-panel: #101317;
      --bg-panel-alt: #161b20;
      --bg-lcd: #0b0e11;
      --border-strong: #853d00;
      --border-subtle: #47270b;
      --text-primary: #ffb000;
      --text-secondary: #e08200;
      --text-muted: #b06200;

      --accent-blue: #b45309;
      --accent-blue-text: #ffd27d;
      --accent-orange: #c2410c;
      --accent-green: #15803d;
      --accent-amber: #b45309;
      --accent-red: #b91c1c;
      --accent-cyan: #d97706;

      --btn-bg: #15191e;
      --btn-border: #964600;
      --btn-shadow: #3b1900;
      --tile-filter: brightness(0.52) contrast(1.3) sepia(0.55) hue-rotate(-22deg) saturate(0.85);
      --overlay-backdrop: rgba(0, 0, 0, 0.82);
    }

    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      height: 100dvh;
      overflow: hidden;
      font-family: var(--font-sans);
      background: var(--bg-panel);
      color: var(--text-primary);
      user-select: none;
    }

    #app {
      position: fixed;
      inset: 0;
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100dvh;
      background: var(--bg-screen);
    }

    button, input, select, textarea { font-family: inherit; color: inherit; }
    button { touch-action: manipulation; cursor: pointer; }

    /* BARRA SUPERIOR */
    .gps-topbar {
      background: var(--bg-panel);
      border-bottom: 3px solid var(--border-strong);
      padding: calc(5px + env(safe-area-inset-top, 0px)) 8px 5px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      z-index: 600;
      flex-shrink: 0;
    }

    .topbar-brand-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
    }

    .brand-title {
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 900;
      font-size: 0.9rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .brand-led {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: 2px solid var(--border-strong);
      background: #94a3b8;
      flex-shrink: 0;
    }
    .brand-led.live { background: #10b981; box-shadow: 0 0 8px #10b981; }
    .brand-led.sim { background: #f59e0b; box-shadow: 0 0 8px #f59e0b; }
    .brand-led.err { background: #ef4444; }

    .topbar-actions {
      display: grid;
      grid-template-columns: repeat(4, auto);
      align-items: center;
      gap: 5px;
      min-width: 0;
    }

    .top-ctrl-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      min-height: 30px;
      padding: 3px 9px;
      border: 2px solid var(--border-strong);
      border-radius: 6px;
      background: var(--btn-bg);
      font-size: 0.72rem;
      font-weight: 900;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      box-shadow: 0 2px 0 var(--btn-shadow);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }

    .top-ctrl-btn:active { transform: translateY(2px); box-shadow: none; }
    .top-ctrl-btn.active-real { background: var(--accent-green); color: #ffffff; }
    .top-ctrl-btn.active-sim { background: var(--accent-amber); color: #ffffff; }

    .https-warning-banner {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      background: #fef3c7;
      color: #78350f;
      border: 2px solid #b45309;
      border-radius: 6px;
      padding: 3px 6px;
      font-size: 0.71rem;
      font-weight: 800;
      line-height: 1.2;
      min-width: 0;
    }

    html[data-theme="night"] .https-warning-banner {
      background: #2b1400;
      color: #ffd27d;
      border-color: #d97706;
    }

    .https-warning-banner.visible { display: flex; }

    .https-warning-msg {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .https-warning-actions { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }

    .warn-mini-btn {
      border: 1.5px solid var(--border-strong);
      border-radius: 4px;
      padding: 2px 6px;
      min-height: 22px;
      font-size: 0.66rem;
      font-weight: 900;
      text-transform: uppercase;
      background: var(--bg-panel);
    }
    .warn-mini-btn.sim-go { background: var(--accent-amber); color: #ffffff; }

    .telemetry-strip {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 5px;
    }

    .lcd-cell {
      background: var(--bg-lcd);
      border: 2px solid var(--border-subtle);
      border-radius: 6px;
      padding: 4px 7px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-width: 0;
      overflow: hidden;
      gap: 1px;
    }

    .lcd-cell.clickable { cursor: pointer; border-color: var(--border-strong); }

    .lcd-label {
      font-size: 0.63rem;
      font-weight: 800;
      text-transform: uppercase;
      color: var(--text-muted);
      letter-spacing: 0.03em;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }

    .lcd-label > span {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }

    .lcd-value {
      font-family: var(--font-mono);
      font-size: 0.84rem;
      font-weight: 800;
      color: var(--text-primary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }

    .signal-badge { display: flex; align-items: center; gap: 4px; min-width: 0; }
    .signal-text-wrap { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
    .clock-stack { display: flex; flex-direction: column; gap: 0; min-width: 0; line-height: 1.15; }
    .clock-main { font-family: var(--font-mono); font-size: 0.8rem; font-weight: 900; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .clock-sub { font-family: var(--font-mono); font-size: 0.67rem; font-weight: 800; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .acc-good { color: #059669; }
    .acc-fair { color: #d97706; }
    .acc-poor { color: #dc2626; }
    html[data-theme="night"] .acc-good { color: #ffb000; }
    html[data-theme="night"] .acc-fair { color: #f59e0b; }
    html[data-theme="night"] .acc-poor { color: #ff453a; }

    .coord-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      background: var(--bg-lcd);
      border: 2px solid var(--border-strong);
      border-radius: 6px;
      padding: 3px 7px;
      min-width: 0;
    }

    .coord-input {
      font-family: var(--font-mono);
      font-size: 0.85rem;
      font-weight: 900;
      letter-spacing: 0.01em;
      min-width: 0;
      flex: 1;
      background: transparent;
      border: none;
      padding: 1px 2px;
      user-select: text;
    }
    .coord-input:focus { outline: 2px solid var(--accent-blue); border-radius: 3px; background: var(--bg-panel); }

    .coord-controls { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
    .fmt-select { border: 2px solid var(--border-strong); border-radius: 5px; background: var(--bg-panel); font-size: 0.72rem; font-weight: 800; padding: 2px 4px; min-height: 26px; }
    .icon-mini-btn { border: 2px solid var(--border-strong); border-radius: 5px; background: var(--bg-panel); padding: 2px 7px; min-height: 26px; font-size: 0.7rem; font-weight: 800; }
    .icon-mini-btn.copied { background: var(--accent-green); color: #ffffff; }

    @media (max-width: 640px) {
      .gps-topbar { padding: calc(4px + env(safe-area-inset-top, 0px)) 6px 4px; gap: 4px; }
      .topbar-brand-row { flex-direction: column; align-items: stretch; gap: 4px; }
      .brand-title { font-size: 0.8rem; line-height: 1.1; }
      .topbar-actions { grid-template-columns: repeat(4, minmax(0, 1fr)); width: 100%; gap: 4px; }
      .top-ctrl-btn { min-height: 28px; padding: 3px 3px; font-size: clamp(0.61rem, 2.55vw, 0.72rem); }
      .telemetry-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; }
      .lcd-cell { padding: 3px 6px; }
      .lcd-label { font-size: 0.59rem; }
      .lcd-value { font-size: clamp(0.72rem, 3.2vw, 0.82rem); }
      .clock-main { font-size: clamp(0.71rem, 3.1vw, 0.8rem); }
      .clock-sub { font-size: 0.63rem; }
      .coord-bar { flex-wrap: wrap; padding: 3px 6px; gap: 4px; }
      .coord-input { flex: 1 1 100%; width: 100%; font-size: clamp(0.76rem, 3.5vw, 0.86rem); }
      .coord-controls { width: 100%; justify-content: flex-end; }
      .fmt-select { flex: 1; min-height: 24px; font-size: 0.68rem; }
      .icon-mini-btn { min-height: 24px; font-size: 0.68rem; }
    }

    /* MAPA Y HUDS */
    .gps-screen {
      position: relative;
      flex: 1;
      min-height: 0;
      width: 100%;
      overflow: hidden;
      background: var(--bg-screen);
    }

    #map { width: 100%; height: 100%; z-index: 1; background: var(--bg-screen); }
    .leaflet-tile-pane { filter: var(--tile-filter); transition: filter 0.25s ease; }

    .trip-hud {
      position: absolute;
      top: 8px;
      left: 10px;
      z-index: 450;
      background: var(--bg-panel);
      border: 2px solid var(--border-strong);
      border-radius: 8px;
      box-shadow: 0 2px 0 var(--btn-shadow);
      padding: 5px 8px;
      max-width: calc(100% - 68px);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .trip-hud-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .rec-badge { display: inline-flex; align-items: center; gap: 5px; font-size: 0.7rem; font-weight: 900; letter-spacing: 0.04em; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .rec-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--text-muted); flex-shrink: 0; }
    .rec-dot.recording { background: #ef4444; animation: pulse-rec 1.1s infinite; }
    .rec-dot.paused { background: #f59e0b; }

    @keyframes pulse-rec {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.35; transform: scale(0.85); }
    }

    .trip-metrics { display: grid; grid-template-columns: repeat(4, auto); gap: 4px 10px; font-family: var(--font-mono); }
    .trip-metric-item { display: flex; flex-direction: column; min-width: 0; }
    .trip-metric-item small { font-family: var(--font-sans); font-size: 0.58rem; font-weight: 800; text-transform: uppercase; color: var(--text-muted); }
    .trip-metric-item span { font-size: 0.76rem; font-weight: 800; white-space: nowrap; }
    .trip-quick-btns { display: flex; gap: 5px; margin-top: 2px; flex-wrap: wrap; }

    .mini-action-btn { border: 2px solid var(--border-strong); border-radius: 5px; background: var(--btn-bg); padding: 3px 7px; font-size: 0.69rem; font-weight: 800; text-transform: uppercase; }
    .mini-action-btn.danger { background: var(--accent-red); color: #fff; }
    .mini-action-btn.warn { background: var(--accent-amber); color: #fff; }
    .mini-action-btn.ok { background: var(--accent-green); color: #fff; }

    @media (max-width: 640px) {
      .trip-hud { top: 6px; left: 8px; padding: 4px 7px; max-width: calc(100% - 62px); }
      .trip-metrics { grid-template-columns: repeat(2, auto); gap: 2px 10px; }
      .trip-metric-item span { font-size: 0.71rem; }
    }

    .map-side-controls { position: absolute; top: 8px; right: 8px; z-index: 450; display: flex; flex-direction: column; gap: 5px; }
    .map-fab {
      width: 42px;
      height: 42px;
      border: 2px solid var(--border-strong);
      border-radius: 8px;
      background: var(--bg-panel);
      box-shadow: 0 2px 0 var(--btn-shadow);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 1rem;
      line-height: 1;
    }
    .map-fab:active { transform: translateY(2px); box-shadow: none; }
    .map-fab.active { background: var(--accent-orange); color: #ffffff; }
    .map-fab small { font-size: 0.52rem; text-transform: uppercase; margin-top: 2px; letter-spacing: 0.02em; }

    @media (max-width: 640px) {
      .map-side-controls { top: 6px; right: 6px; gap: 4px; }
      .map-fab { width: 40px; height: 40px; }
    }

    .tap-mode-hint {
      position: absolute;
      top: 8px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 470;
      background: var(--accent-orange);
      color: #ffffff;
      border: 2px solid var(--border-strong);
      border-radius: 20px;
      padding: 5px 12px;
      font-size: 0.74rem;
      font-weight: 900;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.35);
      display: none;
      align-items: center;
      gap: 8px;
      white-space: nowrap;
    }
    .tap-mode-hint.visible { display: flex; }

    .sim-bar {
      position: absolute;
      bottom: 24px;
      right: 8px;
      z-index: 445;
      background: var(--bg-panel);
      border: 2px solid var(--accent-amber);
      border-radius: 8px;
      padding: 4px 7px;
      display: none;
      align-items: center;
      gap: 5px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    }
    .sim-bar.visible { display: flex; }

    .goto-banner {
      position: absolute;
      bottom: 64px;
      left: 10px;
      right: 10px;
      max-width: 410px;
      z-index: 450;
      background: var(--bg-panel);
      border: 3px solid var(--accent-orange);
      border-radius: 8px;
      padding: 7px 9px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .goto-banner.visible { display: flex; }
    .goto-arrow-box { width: 36px; height: 36px; border-radius: 50%; border: 2px solid var(--border-strong); background: var(--bg-lcd); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .goto-info { flex: 1; min-width: 0; }
    .goto-title { font-size: 0.76rem; font-weight: 900; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .goto-stats { font-family: var(--font-mono); font-size: 0.8rem; font-weight: 900; color: var(--accent-orange); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    /* BOTONERA INFERIOR */
    .gps-deck {
      background: var(--bg-panel);
      border-top: 3px solid var(--border-strong);
      padding: 7px 8px calc(7px + env(safe-area-inset-bottom, 0px));
      display: grid;
      grid-template-columns: 1.5fr 1.25fr 1fr 0.95fr 0.95fr;
      gap: 7px;
      z-index: 600;
      flex-shrink: 0;
    }

    .hw-btn {
      min-height: 54px;
      border: 2px solid var(--btn-border);
      border-radius: 9px;
      background: var(--btn-bg);
      box-shadow: 0 3px 0 var(--btn-shadow);
      padding: 5px 6px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      font-size: 0.72rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      text-align: center;
      line-height: 1.1;
      transition: transform 0.08s ease;
      min-width: 0;
    }
    .hw-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 var(--btn-shadow); }
    .hw-btn svg { width: 21px; height: 21px; flex-shrink: 0; }
    .hw-btn.btn-mark { background: var(--accent-orange); color: #ffffff; flex-direction: row; gap: 7px; font-size: 0.86rem; padding: 6px 10px; }
    .hw-btn.btn-mark svg { width: 24px; height: 24px; }
    .hw-btn.btn-track-rec { background: var(--accent-red); color: #ffffff; }
    .hw-btn.btn-track-pause { background: var(--accent-amber); color: #ffffff; }
    .hw-btn.btn-center-on { background: var(--accent-blue); color: var(--accent-blue-text); }

    @media (max-width: 640px) {
      .gps-deck { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 5px; padding: 6px 7px calc(6px + env(safe-area-inset-bottom, 0px)); }
      #btnMarkWpt { grid-column: span 3; min-height: 48px; font-size: 0.82rem; }
      #btnTrackMain { grid-column: span 3; min-height: 48px; flex-direction: row; gap: 6px; font-size: 0.76rem; }
      #btnCenterMe, #btnLayers, #btnExport { grid-column: span 2; min-height: 40px; flex-direction: row; gap: 4px; font-size: 0.65rem; padding: 4px 3px; }
      #btnCenterMe svg, #btnLayers svg, #btnExport svg { width: 16px; height: 16px; }
    }

    /* DRAWER LATERAL */
    .gps-drawer {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: min(410px, 94vw);
      background: var(--bg-panel);
      border-left: 3px solid var(--border-strong);
      z-index: 700;
      transform: translateX(102%);
      transition: transform 0.22s ease;
      display: flex;
      flex-direction: column;
      box-shadow: -6px 0 24px rgba(0, 0, 0, 0.35);
    }
    .gps-drawer.open { transform: translateX(0); }

    .drawer-header { padding: 10px 12px; border-bottom: 2px solid var(--border-strong); display: flex; align-items: center; justify-content: space-between; gap: 6px; background: var(--bg-panel-alt); }
    .drawer-tabs { display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 2px solid var(--border-strong); background: var(--bg-lcd); }
    .drawer-tab { padding: 10px 6px; border: none; border-right: 1px solid var(--border-subtle); background: transparent; font-size: 0.78rem; font-weight: 900; text-transform: uppercase; }
    .drawer-tab:last-child { border-right: none; }
    .drawer-tab.active { background: var(--accent-blue); color: var(--accent-blue-text); }

    .drawer-body { flex: 1; overflow-y: auto; padding: 10px; display: flex; flex-direction: column; gap: 10px; }
    .drawer-footer { padding: 8px 12px; border-top: 2px solid var(--border-subtle); background: var(--bg-panel-alt); font-size: 0.72rem; font-weight: 700; color: var(--text-muted); text-align: center; }

    .tab-pane { display: none; flex-direction: column; gap: 10px; }
    .tab-pane.active { display: flex; }

    .filter-row { display: flex; flex-direction: column; gap: 6px; }
    .field-input, .field-select, .field-textarea { width: 100%; border: 2px solid var(--border-strong); border-radius: 6px; background: var(--bg-panel); padding: 8px 10px; font-size: 0.9rem; font-weight: 600; }
    .field-textarea { resize: vertical; min-height: 68px; }

    .item-card { background: var(--bg-panel-alt); border: 2px solid var(--border-strong); border-radius: 8px; padding: 9px 10px; display: flex; flex-direction: column; gap: 6px; }
    .item-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
    .cat-tag { display: inline-flex; align-items: center; gap: 5px; font-size: 0.7rem; font-weight: 800; padding: 2px 7px; border-radius: 12px; color: #ffffff; }
    .item-coords { font-family: var(--font-mono); font-size: 0.76rem; color: var(--text-secondary); font-weight: 700; }
    .item-meta { font-size: 0.78rem; color: var(--text-secondary); line-height: 1.35; }
    .item-actions { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 2px; }

    #depthProfileCanvas {
      width: 100%;
      height: 120px;
      display: block;
      border: 1.5px solid var(--border-strong);
      border-radius: 6px;
    }

    /* MODALES */
    .modal-backdrop { position: fixed; inset: 0; z-index: 900; background: var(--overlay-backdrop); display: none; align-items: center; justify-content: center; padding: 12px; }
    .modal-backdrop.open { display: flex; }
    .modal-card { width: min(490px, 100%); max-height: 92dvh; background: var(--bg-panel); border: 3px solid var(--border-strong); border-radius: 10px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5); }
    .modal-header { padding: 11px 14px; background: var(--bg-panel-alt); border-bottom: 2px solid var(--border-strong); display: flex; align-items: center; justify-content: space-between; font-weight: 900; font-size: 0.95rem; text-transform: uppercase; }
    .modal-body { padding: 12px 14px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
    .modal-footer { padding: 10px 14px; border-top: 2px solid var(--border-strong); background: var(--bg-panel-alt); display: flex; justify-content: flex-end; gap: 8px; }

    .pill-btn { display: inline-flex; align-items: center; gap: 4px; min-height: 32px; padding: 4px 9px; border: 2px solid var(--border-strong); border-radius: 6px; background: var(--btn-bg); font-size: 0.74rem; font-weight: 800; text-transform: uppercase; box-shadow: 0 2px 0 var(--btn-shadow); }
    .pill-btn:active { transform: translateY(2px); box-shadow: none; }

    .form-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .field-group { display: flex; flex-direction: column; gap: 4px; }
    .field-group label, .field-group .field-sublabel { font-size: 0.74rem; font-weight: 800; text-transform: uppercase; color: var(--text-secondary); }
    .chips-header-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .clear-chips-btn { background: none; border: none; color: var(--accent-cyan); font-size: 0.72rem; font-weight: 900; text-transform: uppercase; padding: 2px 4px; }
    .quick-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .chip-btn { min-height: 34px; border: 1.5px solid var(--border-strong); border-radius: 14px; background: var(--bg-lcd); padding: 5px 11px; font-size: 0.74rem; font-weight: 700; }
    .chip-btn.selected { background: var(--accent-cyan); border-color: var(--border-strong); color: #ffffff; font-weight: 800; }

    .swatch-row { display: flex; gap: 7px; flex-wrap: wrap; }
    .swatch-btn { width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--border-strong); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 0.75rem; font-weight: 900; }
    .swatch-btn.selected { outline: 3px solid var(--text-primary); outline-offset: 2px; }

    .layer-option { display: flex; align-items: center; justify-content: space-between; padding: 11px 12px; border: 2px solid var(--border-strong); border-radius: 8px; background: var(--bg-panel-alt); font-weight: 800; font-size: 0.88rem; text-align: left; }
    .layer-option.selected { background: var(--accent-blue); color: var(--accent-blue-text); }

    .export-btn-lg { width: 100%; padding: 12px; border: 2px solid var(--border-strong); border-radius: 8px; background: var(--bg-panel-alt); box-shadow: 0 2px 0 var(--btn-shadow); display: flex; align-items: center; justify-content: space-between; text-align: left; font-weight: 800; }
    .export-btn-lg:active { transform: translateY(2px); box-shadow: none; }

    .toast {
      position: fixed;
      bottom: 114px;
      left: 50%;
      transform: translateX(-50%) translateY(10px);
      z-index: 950;
      background: var(--border-strong);
      color: #ffffff;
      padding: 7px 15px;
      border-radius: 20px;
      font-size: 0.78rem;
      font-weight: 800;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
      max-width: 90vw;
      text-align: center;
    }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    .leaflet-control-scale-line { border: 2px solid var(--border-strong); border-top: none; background: var(--bg-panel); color: var(--text-primary); font-family: var(--font-mono); font-weight: 800; font-size: 10px; padding: 1px 5px; }
    .leaflet-control-attribution { font-size: 9px !important; background: rgba(255, 255, 255, 0.78) !important; color: #1e293b !important; padding: 0 4px !important; }
    html[data-theme="night"] .leaflet-control-attribution { background: rgba(16, 19, 23, 0.85) !important; color: var(--text-muted) !important; }
    html[data-theme="night"] .leaflet-control-attribution a { color: var(--text-secondary) !important; }
    .wpt-div-icon { background: transparent; border: none; }
  </style>
</head>
<body>
  <div id="app">
    <header class="gps-topbar">
      <div class="topbar-brand-row">
        <div class="brand-title">
          <span id="gpsLed" class="brand-led" title="Estado de señal GPS"></span>
          <span>BIONAV GPS</span>
          <span style="font-weight:700; opacity:0.75;">MARINO</span>
        </div>

        <div class="topbar-actions" role="group" aria-label="Controles de modo y vistas">
          <button id="btnModeReal" class="top-ctrl-btn active-real" type="button">GPS REAL</button>
          <button id="btnModeSim" class="top-ctrl-btn" type="button">SIMULACIÓN</button>
          <button id="btnThemeToggle" class="top-ctrl-btn" type="button">
            <span id="themeBtnText">☀ DÍA</span>
          </button>
          <button id="btnDrawerToggle" class="top-ctrl-btn" type="button">
            <span>LISTA (<span id="wptCountBadge">0</span>)</span>
          </button>
        </div>
      </div>

      <div id="httpsWarningBanner" class="https-warning-banner" role="alert">
        <span id="httpsWarningText" class="https-warning-msg">⚠ GPS bloqueado (requiere HTTPS). Usa SIMULACIÓN.</span>
        <div class="https-warning-actions">
          <button id="btnWarningUseSim" class="warn-mini-btn sim-go" type="button">SIMULAR</button>
          <button id="btnWarningDismiss" class="warn-mini-btn" type="button" aria-label="Cerrar advertencia">×</button>
        </div>
      </div>

      <div class="telemetry-strip">
        <div class="lcd-cell">
          <div class="lcd-label"><span>SEÑAL / PRECISIÓN</span></div>
          <div class="lcd-value signal-badge">
            <svg width="14" height="12" viewBox="0 0 16 14" style="flex-shrink:0;" aria-hidden="true">
              <rect id="sigBar1" x="1" y="10" width="3" height="4" fill="currentColor" opacity="0.25"/>
              <rect id="sigBar2" x="5" y="7" width="3" height="7" fill="currentColor" opacity="0.25"/>
              <rect id="sigBar3" x="9" y="4" width="3" height="10" fill="currentColor" opacity="0.25"/>
              <rect id="sigBar4" x="13" y="1" width="3" height="13" fill="currentColor" opacity="0.25"/>
            </svg>
            <span id="signalStatusWrap" class="signal-text-wrap">
              <span id="gpsStatusShort">BUSCANDO</span><span id="accReadout"></span>
            </span>
          </div>
        </div>

        <div class="lcd-cell">
          <div class="lcd-label"><span>RUMBO / COG</span></div>
          <div class="lcd-value" id="cogReadout">---° ---</div>
        </div>

        <div class="lcd-cell clickable" id="btnSpeedUnit" title="Cambiar entre nudos (kn) y km/h">
          <div class="lcd-label"><span>VELOCIDAD</span><span id="speedUnitBadge">KN ⇄</span></div>
          <div class="lcd-value" id="speedReadout">0.0 kn</div>
        </div>

        <div class="lcd-cell">
          <div class="lcd-label"><span>LOCAL / UTC</span></div>
          <div class="clock-stack">
            <div class="clock-main" id="clockMainReadout">--:--:-- · --:--Z</div>
            <div class="clock-sub" id="clockSubReadout">--/-- UTC</div>
          </div>
        </div>
      </div>

      <div class="coord-bar">
        <input id="coordReadout" class="coord-input" type="text" readonly value="Esperando fijación GPS..." aria-label="Coordenadas actuales" />
        <div class="coord-controls">
          <select id="coordFormatSelect" class="fmt-select" aria-label="Formato de coordenadas">
            <option value="DDM">DD° MM.mmm'</option>
            <option value="DD">DD.ddddd°</option>
            <option value="UTM">UTM (WGS84)</option>
          </select>
          <button id="btnCopyCoords" class="icon-mini-btn" type="button">COPIAR</button>
        </div>
      </div>
    </header>

    <main class="gps-screen">
      <div id="map"></div>

      <section class="trip-hud" id="tripHud">
        <div class="trip-hud-header">
          <div class="rec-badge">
            <span id="recDot" class="rec-dot"></span>
            <span id="trackStatusLabel">TRACK LISTO</span>
          </div>
          <button id="btnToggleTripDetails" class="icon-mini-btn" type="button" style="min-height:20px; padding:0 6px;">±</button>
        </div>

        <div id="tripMetricsWrap">
          <div class="trip-metrics">
            <div class="trip-metric-item"><small>DISTANCIA</small><span id="hudDist">0.00 km (0.00 mn)</span></div>
            <div class="trip-metric-item"><small>DURACIÓN</small><span id="hudDuration">00:00:00</span></div>
            <div class="trip-metric-item"><small>PROM / MÁX</small><span id="hudSpeeds">0.0 / 0.0 kn</span></div>
            <div class="trip-metric-item"><small>VÉRTICES</small><span id="hudVertices">0 pts</span></div>
          </div>

          <div class="trip-quick-btns" id="tripQuickBtns" style="display:none;">
            <button id="btnHudPauseResume" class="mini-action-btn warn" type="button">PAUSAR</button>
            <button id="btnHudStopSave" class="mini-action-btn danger" type="button">DETENER Y GUARDAR</button>
            <button id="btnHudClear" class="mini-action-btn" type="button">LIMPIAR</button>
          </div>
        </div>
      </section>

      <div id="tapModeHint" class="tap-mode-hint">
        <span>TOCA EL MAPA PARA MARCAR PUNTO</span>
        <button id="btnCancelTapMode" class="mini-action-btn" type="button">CANCELAR</button>
      </div>

      <div class="map-side-controls">
        <button id="btnZoomIn" class="map-fab" type="button" title="Acercar">+</button>
        <button id="btnZoomOut" class="map-fab" type="button" title="Alejar">−</button>
        <button id="btnTapMarkMode" class="map-fab" type="button" title="Marcar tocando en mapa">
          <span>📍</span><small>MAPA</small>
        </button>
        <button id="btnMeasureReset" class="map-fab" type="button" title="Ajustar vista">
          <span>⛶</span><small>VER TODO</small>
        </button>
      </div>

      <div id="simBar" class="sim-bar">
        <span style="font-size:0.68rem; font-weight:900;">SIM:</span>
        <button id="btnSimSpeed" class="mini-action-btn warn" type="button">1X</button>
        <button id="btnSimSeed" class="mini-action-btn ok" type="button">+ ESTACIONES</button>
      </div>

      <div id="gotoBanner" class="goto-banner">
        <div class="goto-arrow-box">
          <svg id="gotoArrowSvg" width="22" height="22" viewBox="0 0 24 24" style="transition: transform 0.2s;">
            <path d="M12 2L19 20L12 16L5 20L12 2Z" fill="var(--accent-orange)" stroke="var(--border-strong)" stroke-width="1.5"/>
          </svg>
        </div>
        <div class="goto-info">
          <div class="goto-title" id="gotoTargetTitle">IR A: ---</div>
          <div class="goto-stats" id="gotoStats">DIST: --- · BRG: ---°</div>
        </div>
        <button id="btnCancelGoto" class="mini-action-btn danger" type="button">✕</button>
      </div>

      <aside id="gpsDrawer" class="gps-drawer" aria-label="Gestión de puntos y tracks">
        <div class="drawer-header">
          <strong style="font-size:0.86rem; text-transform:uppercase;">Datos de Campo</strong>
          <div style="display:flex; gap:5px; align-items:center;">
            <input id="importFileInput" type="file" accept=".gpx,.geojson,.json,.csv" hidden />
            <button id="btnImportData" class="pill-btn" style="background:var(--accent-blue); color:#fff;" type="button" title="Importar GPX, GeoJSON o CSV">⬆ IMPORTAR</button>
            <button id="btnCloseDrawer" class="pill-btn" type="button">✕</button>
          </div>
        </div>

        <div class="drawer-tabs">
          <button class="drawer-tab active" data-tab="waypoints" type="button">PUNTOS</button>
          <button class="drawer-tab" data-tab="track" type="button">TRACK</button>
          <button class="drawer-tab" data-tab="history" type="button">HISTORIAL</button>
        </div>

        <div class="drawer-body">
          <div id="pane-waypoints" class="tab-pane active">
            <div class="filter-row">
              <input id="wptSearchInput" class="field-input" type="search" placeholder="Buscar por código, perfil, etiqueta, nota..." />
              <select id="wptCatFilter" class="field-select"><option value="ALL">Todas las categorías</option></select>
            </div>
            <div id="wptListContainer" style="display:flex; flex-direction:column; gap:8px;"></div>
          </div>

          <div id="pane-track" class="tab-pane">
            <div class="item-card">
              <strong style="font-size:0.86rem; text-transform:uppercase;">Computador de Track Actual</strong>
              <div class="item-meta" id="trackDrawerStats">Sin recorrido activo.</div>
              <div class="item-actions" style="margin-top:6px;">
                <button id="btnDrawerStart" class="mini-action-btn ok" type="button">INICIAR / REANUDAR</button>
                <button id="btnDrawerPause" class="mini-action-btn warn" type="button">PAUSAR</button>
                <button id="btnDrawerSave" class="mini-action-btn danger" type="button">DETENER Y GUARDAR</button>
                <button id="btnDrawerClear" class="mini-action-btn" type="button">DESCARTAR</button>
              </div>
            </div>

            <div class="item-card">
              <strong style="font-size:0.82rem; text-transform:uppercase;">Perfil de Profundidad / Playa (m)</strong>
              <div class="item-meta" id="depthProfileNote" style="font-size:0.72rem;">--</div>
              <canvas id="depthProfileCanvas" width="350" height="120"></canvas>
              <div class="item-actions" style="margin-top:6px;">
                <button id="btnSaveProfilePng" class="mini-action-btn ok" type="button">GUARDAR PNG</button>
                <button id="btnSaveProfileCsv" class="mini-action-btn" type="button">GUARDAR CSV</button>
              </div>
            </div>

            <div class="item-card">
              <strong style="font-size:0.82rem; text-transform:uppercase;">Últimos vértices registrados</strong>
              <div id="recentVerticesList" class="item-coords" style="line-height:1.5;">---</div>
            </div>
          </div>

          <div id="pane-history" class="tab-pane">
            <div id="historyListContainer" style="display:flex; flex-direction:column; gap:8px;"></div>
          </div>
        </div>

        <div class="drawer-footer">
          BioNav GPS Marino · Aldrin Monroy Rospigliosi · Ilo - Perú
        </div>
      </aside>
    </main>

    <footer class="gps-deck">
      <button id="btnMarkWpt" class="hw-btn btn-mark" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/>
          <circle cx="12" cy="11" r="2.2" fill="currentColor"/>
        </svg>
        <span>MARCAR PUNTO</span>
      </button>

      <button id="btnTrackMain" class="hw-btn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
          <circle cx="12" cy="12" r="9"/>
          <circle cx="12" cy="12" r="4" fill="currentColor"/>
        </svg>
        <span id="trackBtnLabel">INICIAR TRACK</span>
      </button>

      <button id="btnCenterMe" class="hw-btn btn-center-on" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
          <circle cx="12" cy="12" r="7"/>
          <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
          <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
        </svg>
        <span id="centerBtnLabel">CENTRAR ON</span>
      </button>

      <button id="btnLayers" class="hw-btn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
          <polygon points="12 2 2 7 12 12 22 7 12 2"/>
          <polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/>
        </svg>
        <span id="layersBtnLabel">CAPAS</span>
      </button>

      <button id="btnExport" class="hw-btn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        <span>EXPORTAR</span>
      </button>
    </footer>
  </div>

  <!-- MODAL WAYPOINT -->
  <div id="modalWaypoint" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="wptModalTitle">
    <div class="modal-card">
      <div class="modal-header">
        <span id="wptModalTitle">MARCAR WAYPOINT</span>
        <button class="pill-btn" type="button" onclick="closeModal('modalWaypoint')">✕</button>
      </div>
      <form id="wptForm" class="modal-body">
        <input type="hidden" id="wptEditId" />
        <div class="lcd-cell" style="padding:6px 8px;">
          <div class="lcd-label"><span>POSICIÓN CAPTURADA</span><span id="wptSourceTag">GPS</span></div>
          <div class="lcd-value" id="wptModalCoords">--</div>
        </div>

        <div class="field-group">
          <label for="wptProfileSelect">Perfil de trabajo</label>
          <select id="wptProfileSelect" class="field-select">
            <option value="costero">Costero</option>
            <option value="marino_pesca">Marino / Pesca</option>
            <option value="evaluaciones">Evaluaciones / Monitoreos</option>
            <option value="cuenca">Cuenca / Fauna</option>
            <option value="general">General</option>
          </select>
        </div>

        <div class="form-grid-2">
          <div class="field-group">
            <label for="wptNameInput">Código / Nombre</label>
            <input id="wptNameInput" class="field-input" type="text" required maxlength="32" placeholder="EVA-01" />
          </div>
          <div class="field-group">
            <label for="wptCatSelect">Categoría marina</label>
            <select id="wptCatSelect" class="field-select"></select>
          </div>
        </div>

        <div class="field-group">
          <div class="chips-header-row">
            <span class="field-sublabel">Etiquetas rápidas del perfil (selección múltiple)</span>
            <button type="button" id="btnClearProfileChips" class="clear-chips-btn">Limpiar</button>
          </div>
          <div id="profileChipsContainer" class="quick-chips" role="group" aria-label="Etiquetas del perfil"></div>
        </div>

        <div class="field-group">
          <label>Color / Icono en mapa</label>
          <div id="wptColorSwatches" class="swatch-row"></div>
        </div>

        <div class="form-grid-2">
          <div class="field-group">
            <label for="wptDepthInput">Profundidad / Cota (m)</label>
            <input id="wptDepthInput" class="field-input" type="number" step="0.1" placeholder="ej. -4.5 o 1.2" />
          </div>
          <div class="field-group">
            <label for="wptTempInput">Temp. / Marea / Obs. rápida</label>
            <input id="wptTempInput" class="field-input" type="text" maxlength="120" placeholder="ej. 16.8 °C · Bajamar" />
          </div>
        </div>

        <div class="quick-chips" id="quickObsChips">
          <button type="button" class="chip-btn" data-chip="Bajamar">Bajamar</button>
          <button type="button" class="chip-btn" data-chip="Pleamar">Pleamar</button>
          <button type="button" class="chip-btn" data-chip="Llenante">Llenante</button>
          <button type="button" class="chip-btn" data-chip="Vaciante">Vaciante</button>
          <button type="button" class="chip-btn" data-chip="Intermareal arenoso">Intermareal arenoso</button>
          <button type="button" class="chip-btn" data-chip="Intermareal rocoso">Intermareal rocoso</button>
          <button type="button" class="chip-btn" data-chip="Pradera macroalgas">Pradera macroalgas</button>
          <button type="button" class="chip-btn" data-chip="Fondo arenoso">Fondo arenoso</button>
          <button type="button" class="chip-btn" data-chip="TSM">TSM</button>
          <button type="button" class="chip-btn" data-chip="Oleaje fuerte">Oleaje fuerte</button>
          <button type="button" class="chip-btn" data-chip="Macroplásticos">Macroplásticos</button>
        </div>

        <div class="field-group">
          <label for="wptNotesInput">Comentarios / Notas de campo</label>
          <textarea id="wptNotesInput" class="field-textarea" placeholder="Especies observadas, sustrato, equipo, cauce, faena o condiciones..."></textarea>
        </div>
      </form>
      <div class="modal-footer">
        <button class="pill-btn" type="button" onclick="closeModal('modalWaypoint')">CANCELAR</button>
        <button id="btnSaveWpt" class="pill-btn" style="background:var(--accent-orange); color:#fff;" type="submit" form="wptForm">GUARDAR PUNTO</button>
      </div>
    </div>
  </div>

  <!-- MODAL CAPAS -->
  <div id="modalLayers" class="modal-backdrop" role="dialog" aria-modal="true">
    <div class="modal-card">
      <div class="modal-header">
        <span>CAPAS BASE Y CARTA</span>
        <button class="pill-btn" type="button" onclick="closeModal('modalLayers')">✕</button>
      </div>
      <div class="modal-body">
        <button class="layer-option" data-layer="osm" type="button">
          <div><div>Costero / Callejero (OSM)</div><small style="font-weight:600; opacity:0.8;">Línea de costa, puertos, accesos y vías</small></div><span>🗺</span>
        </button>
        <button class="layer-option" data-layer="satellite" type="button">
          <div><div>Satélite / Híbrido Costero</div><small style="font-weight:600; opacity:0.8;">Imágenes aéreas para arrecifes, playas e islotes</small></div><span>🛰</span>
        </button>
        <button class="layer-option" data-layer="offline" type="button">
          <div><div>Carta Cuadrícula (100% Offline)</div><small style="font-weight:600; opacity:0.8;">Grilla geográfica sin internet ni saturación visual</small></div><span>🧭</span>
        </button>
      </div>
    </div>
  </div>

  <!-- MODAL EXPORTAR -->
  <div id="modalExport" class="modal-backdrop" role="dialog" aria-modal="true">
    <div class="modal-card">
      <div class="modal-header">
        <span>EXPORTAR TRACK Y WAYPOINTS</span>
        <button class="pill-btn" type="button" onclick="closeModal('modalExport')">✕</button>
      </div>
      <div class="modal-body">
        <div class="lcd-cell" style="padding:8px 10px;">
          <div class="lcd-label"><span>RESUMEN DE SESIÓN A EXPORTAR</span></div>
          <div class="lcd-value" id="exportSummaryText" style="white-space:normal; font-size:0.82rem;">--</div>
        </div>
        <div class="field-group">
          <label for="exportFilenameInput">Nombre base del archivo</label>
          <input id="exportFilenameInput" class="field-input" type="text" value="BioNav_Salida" />
        </div>
        <button id="btnDlGpx" class="export-btn-lg" type="button">
          <div><div>GPX Estándar (.gpx)</div><small style="font-weight:600; opacity:0.8;">Garmin BaseCamp, QGIS, ArcGIS y GPS de mano</small></div><span>⬇ GPX</span>
        </button>
        <button id="btnDlGeojson" class="export-btn-lg" type="button">
          <div><div>GeoJSON (.geojson)</div><small style="font-weight:600; opacity:0.8;">QGIS, R (sf::st_read) y Python (geopandas)</small></div><span>⬇ JSON</span>
        </button>
        <button id="btnDlCsv" class="export-btn-lg" type="button">
          <div><div>Tabla CSV (.csv)</div><small style="font-weight:600; opacity:0.8;">Excel con columnas estándar y UTF-8 BOM</small></div><span>⬇ CSV</span>
        </button>
      </div>
    </div>
  </div>

  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/@turf/turf@7/turf.min.js"></script>
  <script src="./profiles_3.js"></script>

  <script>
    (function () {
      "use strict";

      const STORAGE_KEYS = { STATE: "bionav_gps_v1_state", HISTORY: "bionav_gps_v1_history" };

      const CATEGORIES = [
        { id: "bentonico", label: "Muestreo bentónico / Intermareal", prefix: "BEN", color: "#059669", gpxSym: "Flag, Green", iconChar: "★" },
        { id: "basura", label: "Basura marina / Plásticos", prefix: "PLA", color: "#9333ea", gpxSym: "Trash", iconChar: "♻" },
        { id: "oceanografia", label: "Oceanografía / CTD / TSM", prefix: "CTD", color: "#0284c7", gpxSym: "Buoy, White", iconChar: "≈" },
        { id: "fauna", label: "Avistamiento fauna", prefix: "FAU", color: "#d97706", gpxSym: "Animal Tracks", iconChar: "◈" },
        { id: "caladero", label: "Caladero / Lance / Observación", prefix: "LAN", color: "#4f46e5", gpxSym: "Anchor", iconChar: "⚓" },
        { id: "peligro", label: "Peligro / Rompiente / Obstáculo", prefix: "PEL", color: "#dc2626", gpxSym: "Skull and Crossbones", iconChar: "▲" }
      ];

      const SWATCH_COLORS = ["#059669", "#9333ea", "#0284c7", "#d97706", "#4f46e5", "#dc2626", "#0f172a", "#0d9488"];

      // Transecto costero-marino en Bahía de Ilo y Punta Coles (Moquegua, Perú)
      const SIM_ROUTE = [
        { lat: -17.64150, lon: -71.35120, speed: 1.8, alt: 0.8 },
        { lat: -17.64880, lon: -71.35860, speed: 2.8, alt: 0.4 },
        { lat: -17.65840, lon: -71.36650, speed: 3.4, alt: 0.2 },
        { lat: -17.66920, lon: -71.37380, speed: 3.9, alt: 0.0 },
        { lat: -17.68150, lon: -71.38020, speed: 3.7, alt: 0.0 },
        { lat: -17.69480, lon: -71.38540, speed: 3.1, alt: 0.1 },
        { lat: -17.70260, lon: -71.38120, speed: 2.6, alt: 0.2 },
        { lat: -17.69350, lon: -71.37520, speed: 2.9, alt: 0.3 },
        { lat: -17.67620, lon: -71.36940, speed: 3.3, alt: 0.3 },
        { lat: -17.65700, lon: -71.36020, speed: 2.7, alt: 0.5 },
        { lat: -17.64150, lon: -71.35120, speed: 1.5, alt: 0.8 }
      ];

      const SIM_SAMPLE_WPTS = [
        { name: "BEN-01", category: "bentonico", perfil_id: "evaluaciones", perfil: "Evaluaciones / Monitoreos", etiquetas: ["Submareal somero", "Fondo duro"], lat: -17.69350, lon: -71.37520, depth: -4.2, temp: "16.5 °C · Pradera macroalgas", notes: "Banco natural Punta Coles: pradera Lessonia sp., Pyura chilensis y Concholepas." },
        { name: "OCE-01", category: "oceanografia", perfil_id: "marino_pesca", perfil: "Marino / Pesca", etiquetas: ["Zona de pesca / Cala"], lat: -17.66920, lon: -71.37380, depth: -12.0, temp: "16.8 °C · S 34.9 PSU", notes: "Estación oceanográfica Bahía de Ilo: perfil CTD y disco Secchi (3.1 m)." },
        { name: "FAU-01", category: "fauna", perfil_id: "cuenca", perfil: "Cuenca / Fauna", etiquetas: ["Desembocadura"], lat: -17.70260, lon: -71.38120, depth: null, temp: "Pleamar · Grupo mixto", notes: "Apostadero Reserva Punta Coles: Otaria flavescens, pingüino de Humboldt y aves guaneras." },
        { name: "PEL-01", category: "peligro", perfil_id: "marino_pesca", perfil: "Marino / Pesca", etiquetas: ["Zona de bajeríos"], lat: -17.68150, lon: -71.38020, depth: -1.6, temp: "Oleaje fuerte", notes: "Bajo rocoso con rompiente en borde norte de Punta Coles." }
      ];

      const state = {
        theme: "day",
        coordFormat: "DDM",
        speedUnit: "kn",
        baseLayer: "osm",
        followMe: true,
        tapMarkMode: false,
        gpsMode: "searching",
        simActive: false,
        simSpeedMult: 1,
        httpsWarningDismissed: false,
        currentPos: null,
        prevPos: null,
        trackStatus: "idle",
        activeTrack: [],
        trackDistanceKm: 0,
        trackDurationMs: 0,
        trackMaxSpeedMps: 0,
        lastTrackTickMs: null,
        waypoints: [],
        gotoWaypointId: null,
        history: [],
        loadedHistoryOverlayId: null
      };

      let watchId = null, simTimerId = null, simSegIdx = 0, simSegProgress = 0;
      let pendingWptCoords = null, selectedSwatchColor = CATEGORIES[0].color, wakeLockSentinel = null;
      let activeProfileKey = typeof obtenerPerfilGuardado === "function" ? obtenerPerfilGuardado() : "costero";
      let selectedProfileChips = new Set();

      function toRad(deg) { return (deg * Math.PI) / 180; }
      function toDeg(rad) { return (rad * 180) / Math.PI; }

      function toLocalISOString(msOrDate = Date.now()) {
        const d = new Date(msOrDate);
        const pad = (n) => String(n).padStart(2, "0");
        const offsetMin = -d.getTimezoneOffset();
        const sign = offsetMin >= 0 ? "+" : "-";
        const absMin = Math.abs(offsetMin);
        const offH = pad(Math.floor(absMin / 60));
        const offM = pad(absMin % 60);
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${sign}${offH}:${offM}`;
      }

      function formatLocalDatePart(msOrDate = Date.now()) {
        return toLocalISOString(msOrDate).slice(0, 10);
      }

      function formatLocalHM(msOrDate = Date.now()) {
        return toLocalISOString(msOrDate).slice(0, 16).replace("T", " ");
      }

      function formatLocalClockHMS(msOrDate = Date.now()) {
        return toLocalISOString(msOrDate).slice(11, 19);
      }

      function calcDistanceKm(lat1, lon1, lat2, lon2) {
        if (lat1 === lat2 && lon1 === lon2) return 0;
        if (typeof turf !== "undefined" && turf.distance) {
          return turf.distance(turf.point([lon1, lat1]), turf.point([lon2, lat2]), { units: "kilometers" });
        }
        const R = 6371.0088, dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
        return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      }

      function calcBearingDeg(lat1, lon1, lat2, lon2) {
        if (lat1 === lat2 && lon1 === lon2) return 0;
        if (typeof turf !== "undefined" && turf.bearing) {
          return (turf.bearing(turf.point([lon1, lat1]), turf.point([lon2, lat2])) + 360) % 360;
        }
        const y = Math.sin(toRad(lon2 - lon1)) * Math.cos(toRad(lat2));
        const x = Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) - Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(toRad(lon2 - lon1));
        return (toDeg(Math.atan2(y, x)) + 360) % 360;
      }

      function calcPolygonAreaM2(points) {
        if (!Array.isArray(points) || points.length < 3) return 0;
        const ring = points.map((p) => [p.lon, p.lat]);
        ring.push([points[0].lon, points[0].lat]);
        if (typeof turf !== "undefined" && turf.area) {
          try { return turf.area(turf.polygon([ring])); } catch (e) {}
        }
        const R = 6378137.0;
        let area = 0;
        for (let i = 0; i < ring.length - 1; i++) {
          const [lon1, lat1] = ring[i], [lon2, lat2] = ring[i + 1];
          area += toRad(lon2 - lon1) * (2 + Math.sin(toRad(lat1)) + Math.sin(toRad(lat2)));
        }
        return Math.abs((area * R * R) / 2);
      }

      function formatArea(areaM2) {
        if (areaM2 < 10000) return `${Math.round(areaM2).toLocaleString()} m²`;
        return `${(areaM2 / 10000).toFixed(2)} ha (${(areaM2 / 1e6).toFixed(3)} km²)`;
      }

      function getCompassCardinal(deg) {
        const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"];
        return dirs[Math.round(((deg % 360) / 22.5)) % 16];
      }

      function latLonToUTM(lat, lon) {
        if (lat < -80 || lat > 84) return "Fuera de rango UTM";
        const a = 6378137.0, f = 1 / 298.257223563, k0 = 0.9996, e2 = 2 * f - f * f, ep2 = e2 / (1 - e2);
        let zone = Math.floor((lon + 180) / 6) + 1;
        if (lat >= 56 && lat < 64 && lon >= 3 && lon < 12) zone = 32;
        if (lat >= 72 && lat < 84) {
          if (lon >= 0 && lon < 9) zone = 31; else if (lon >= 9 && lon < 21) zone = 33;
          else if (lon >= 21 && lon < 33) zone = 35; else if (lon >= 33 && lon < 42) zone = 37;
        }
        const latRad = toRad(lat), lonRad = toRad(lon), lon0 = toRad((zone - 1) * 6 - 180 + 3);
        const sinLat = Math.sin(latRad), cosLat = Math.cos(latRad), tanLat = Math.tan(latRad);
        const N = a / Math.sqrt(1 - e2 * sinLat * sinLat), T = tanLat * tanLat, C = ep2 * cosLat * cosLat, A = cosLat * (lonRad - lon0);
        const M = a * (
          (1 - e2 / 4 - (3 * e2 * e2) / 64 - (5 * e2 * e2 * e2) / 256) * latRad -
          ((3 * e2) / 8 + (3 * e2 * e2) / 32 + (45 * e2 * e2 * e2) / 1024) * Math.sin(2 * latRad) +
          ((15 * e2 * e2) / 256 + (45 * e2 * e2 * e2) / 1024) * Math.sin(4 * latRad) -
          ((35 * e2 * e2 * e2) / 3072) * Math.sin(6 * latRad)
        );
        const easting = k0 * N * (A + ((1 - T + C) * Math.pow(A, 3)) / 6 + ((5 - 18 * T + T * T + 72 * C - 58 * ep2) * Math.pow(A, 5)) / 120) + 500000.0;
        let northing = k0 * (M + N * tanLat * ((A * A) / 2 + ((5 - T + 9 * C + 4 * C * C) * Math.pow(A, 4)) / 24 + ((61 - 58 * T + T * T + 600 * C - 330 * ep2) * Math.pow(A, 6)) / 720));
        if (lat < 0) northing += 10000000.0;
        const bands = "CDEFGHJKLMNPQRSTUVWXX";
        return `${zone}${bands[Math.min(bands.length - 1, Math.max(0, Math.floor((lat + 80) / 8)))]} ${Math.round(easting)}E ${Math.round(northing)}N`;
      }

      function formatCoords(lat, lon, format = state.coordFormat) {
        if (typeof lat !== "number" || typeof lon !== "number" || Number.isNaN(lat) || Number.isNaN(lon)) return "---";
        if (format === "DD") return `${lat.toFixed(5)}°, ${lon.toFixed(5)}°`;
        if (format === "UTM") return latLonToUTM(lat, lon);
        const fmtPart = (val, posChar, negChar, padDeg) => {
          const hemi = val >= 0 ? posChar : negChar, abs = Math.abs(val), deg = Math.floor(abs), min = (abs - deg) * 60;
          return `${String(deg).padStart(padDeg, "0")}° ${min.toFixed(3).padStart(6, "0")}' ${hemi}`;
        };
        return `${fmtPart(lat, "N", "S", 2)}  ${fmtPart(lon, "E", "O", 3)}`;
      }

      function formatSpeed(mps, unit = state.speedUnit) {
        const safe = typeof mps === "number" && mps >= 0 ? mps : 0;
        return unit === "kmh" ? `${(safe * 3.6).toFixed(1)} km/h` : `${(safe * 1.943844).toFixed(1)} kn`;
      }

      function formatDuration(ms) {
        const totalSec = Math.max(0, Math.floor(ms / 1000));
        return `${String(Math.floor(totalSec / 3600)).padStart(2, "0")}:${String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0")}:${String(totalSec % 60).padStart(2, "0")}`;
      }

      function formatDistanceShort(km) { return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(2)} km`; }
      function escapeHtml(str) { return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }

      function getCategoriesForProfile(profileKey) {
        if (
          typeof PERFILES_MUESTREO !== "undefined" &&
          PERFILES_MUESTREO[profileKey] &&
          Array.isArray(PERFILES_MUESTREO[profileKey].categorias) &&
          PERFILES_MUESTREO[profileKey].categorias.length > 0
        ) {
          return PERFILES_MUESTREO[profileKey].categorias;
        }
        return CATEGORIES;
      }

      function getAllKnownCategories() {
        const map = new Map();
        CATEGORIES.forEach((c) => map.set(c.id, c));
        if (typeof PERFILES_MUESTREO !== "undefined") {
          Object.values(PERFILES_MUESTREO).forEach((prof) => {
            (prof.categorias || []).forEach((c) => {
              if (!map.has(c.id)) map.set(c.id, c);
            });
          });
        }
        return Array.from(map.values());
      }

      function getCategoryById(id) {
        return getAllKnownCategories().find((c) => c.id === id) || CATEGORIES[0];
      }

      function populateCategoriesForProfile(profileKey, preferredCatId = null) {
        const modalSel = document.getElementById("wptCatSelect");
        if (!modalSel) return CATEGORIES[0];

        const cats = getCategoriesForProfile(profileKey);
        modalSel.innerHTML = "";

        cats.forEach((c) => {
          const opt = document.createElement("option");
          opt.value = c.id;
          opt.textContent = c.label;
          modalSel.appendChild(opt);
        });

        const targetCat =
          (preferredCatId && cats.some((c) => c.id === preferredCatId) && preferredCatId) ||
          cats[0].id;

        modalSel.value = targetCat;
        const catObj = getCategoryById(targetCat);
        selectedSwatchColor = catObj.color;
        renderSwatches();
        return catObj;
      }

      function getProfileLabel(profileKey) {
        if (typeof PERFILES_MUESTREO !== "undefined" && PERFILES_MUESTREO[profileKey]) {
          return PERFILES_MUESTREO[profileKey].label;
        }
        return "General";
      }

      function getProfileChips(profileKey) {
        if (typeof PERFILES_MUESTREO !== "undefined" && PERFILES_MUESTREO[profileKey]) {
          return PERFILES_MUESTREO[profileKey].chips || [];
        }
        return [];
      }

      function getSuggestedCodeForCurrentForm(pistaExtra = "") {
        const catSel = document.getElementById("wptCatSelect");
        const catObj = catSel ? getCategoryById(catSel.value) : getCategoriesForProfile(activeProfileKey)[0];
        const pista = pistaExtra || (catObj ? catObj.label : "");

        if (typeof sugerirCodigoWaypoint === "function") {
          return sugerirCodigoWaypoint(activeProfileKey, pista, state.waypoints);
        }

        const pref = (catObj && catObj.prefix ? catObj.prefix : "WPT").slice(0, 3).toUpperCase();
        return `${pref}-${String(state.waypoints.length + 1).padStart(2, "0")}`;
      }

      function refreshAutoWaypointCodeIfNeeded(pistaExtra = "") {
        const editId = document.getElementById("wptEditId").value;
        const nameInput = document.getElementById("wptNameInput");
        if (editId || !nameInput) return;
        if (nameInput.dataset.userEdited === "true" && nameInput.value.trim() !== "") return;
        nameInput.value = getSuggestedCodeForCurrentForm(pistaExtra);
        nameInput.dataset.userEdited = "false";
      }

      function renderProfileChipsUI() {
        const container = document.getElementById("profileChipsContainer");
        if (!container) return;
        const chips = getProfileChips(activeProfileKey);
        container.innerHTML = "";

        chips.forEach((chipLabel) => {
          const isSel = selectedProfileChips.has(chipLabel);
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "chip-btn" + (isSel ? " selected" : "");
          btn.textContent = chipLabel;
          btn.setAttribute("aria-pressed", isSel ? "true" : "false");

          btn.addEventListener("click", () => {
            const tempInput = document.getElementById("wptTempInput");
            if (selectedProfileChips.has(chipLabel)) {
              selectedProfileChips.delete(chipLabel);
              btn.classList.remove("selected");
              btn.setAttribute("aria-pressed", "false");
            } else {
              selectedProfileChips.add(chipLabel);
              btn.classList.add("selected");
              btn.setAttribute("aria-pressed", "true");
              if (tempInput) {
                const currentParts = tempInput.value.split("·").map((s) => s.trim()).filter(Boolean);
                if (!currentParts.includes(chipLabel)) {
                  tempInput.value = currentParts.length ? `${tempInput.value} · ${chipLabel}` : chipLabel;
                }
              }
              refreshAutoWaypointCodeIfNeeded(chipLabel);
            }
          });

          container.appendChild(btn);
        });
      }

      function syncProfileSelector(profileKey) {
        activeProfileKey = (typeof PERFILES_MUESTREO !== "undefined" && PERFILES_MUESTREO[profileKey]) ? profileKey : "costero";
        if (typeof guardarPerfilActivo === "function") guardarPerfilActivo(activeProfileKey);
        const sel = document.getElementById("wptProfileSelect");
        if (sel) sel.value = activeProfileKey;
        renderProfileChipsUI();
      }

      function copyTextRobust(text, onSuccess, onManualFallback) {
        const str = String(text ?? "");
        if (!str) return;
        const execCommandFallback = () => {
          try {
            const ta = document.createElement("textarea");
            ta.value = str; ta.setAttribute("readonly", "");
            ta.style.position = "fixed"; ta.style.top = "0"; ta.style.left = "0"; ta.style.opacity = "0.01"; ta.style.pointerEvents = "none";
            document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, str.length);
            const ok = document.execCommand("copy"); document.body.removeChild(ta);
            return Boolean(ok);
          } catch (err) { return false; }
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function" && window.isSecureContext) {
          navigator.clipboard.writeText(str).then(() => onSuccess(str), () => execCommandFallback() ? onSuccess(str) : onManualFallback(str));
        } else {
          if (execCommandFallback()) onSuccess(str); else onManualFallback(str);
        }
      }

      async function syncWakeLock() {
        if (!("wakeLock" in navigator)) return;
        try {
          if (state.trackStatus === "recording" && document.visibilityState === "visible") {
            if (!wakeLockSentinel) {
              wakeLockSentinel = await navigator.wakeLock.request("screen");
              wakeLockSentinel.addEventListener("release", () => { wakeLockSentinel = null; });
            }
          } else if (wakeLockSentinel) {
            await wakeLockSentinel.release();
            wakeLockSentinel = null;
          }
        } catch (err) {}
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEYS.STATE, JSON.stringify({
            theme: state.theme, coordFormat: state.coordFormat, speedUnit: state.speedUnit, baseLayer: state.baseLayer,
            trackStatus: state.trackStatus === "recording" ? "paused" : state.trackStatus,
            activeTrack: state.activeTrack, trackDistanceKm: state.trackDistanceKm, trackDurationMs: state.trackDurationMs,
            trackMaxSpeedMps: state.trackMaxSpeedMps, waypoints: state.waypoints, gotoWaypointId: state.gotoWaypointId
          }));
        } catch (err) {}
      }

      function saveHistory() {
        try { localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history)); }
        catch (err) { showToast("No se pudo guardar en almacenamiento local."); }
      }

      function loadPersistedData() {
        try {
          const rawState = localStorage.getItem(STORAGE_KEYS.STATE);
          if (rawState) {
            const p = JSON.parse(rawState);
            if (p.theme === "night" || p.theme === "day") state.theme = p.theme;
            if (["DD", "DDM", "UTM"].includes(p.coordFormat)) state.coordFormat = p.coordFormat;
            if (["kn", "kmh"].includes(p.speedUnit)) state.speedUnit = p.speedUnit;
            if (["osm", "satellite", "offline"].includes(p.baseLayer)) state.baseLayer = p.baseLayer;
            if (Array.isArray(p.activeTrack)) state.activeTrack = p.activeTrack;
            if (typeof p.trackDistanceKm === "number") state.trackDistanceKm = p.trackDistanceKm;
            if (typeof p.trackDurationMs === "number") state.trackDurationMs = p.trackDurationMs;
            if (typeof p.trackMaxSpeedMps === "number") state.trackMaxSpeedMps = p.trackMaxSpeedMps;
            if (["idle", "paused", "recording"].includes(p.trackStatus)) {
              state.trackStatus = p.trackStatus === "recording" && state.activeTrack.length > 0 ? "paused" : p.trackStatus;
            }
            if (Array.isArray(p.waypoints)) state.waypoints = p.waypoints;
            if (p.gotoWaypointId) state.gotoWaypointId = p.gotoWaypointId;
          }
          const rawHist = localStorage.getItem(STORAGE_KEYS.HISTORY);
          if (rawHist) {
            const h = JSON.parse(rawHist);
            if (Array.isArray(h)) state.history = h;
          }
        } catch (err) {}
      }

      let mapEngine = null, isLeafletAvailable = typeof L !== "undefined", tileLayers = {}, offlineGridLayer = null;
      let userMarker = null, accuracyCircle = null, activeTrackPolyline = null, historyOverlayPolyline = null, gotoPolyline = null, waypointMarkersLayer = null;
      let tileWarnShown = false, fallbackCanvas = null, fallbackView = { lat: -17.6680, lon: -71.3720, zoom: 13 };

      function initMap() {
        const initialCenter = state.activeTrack.length > 0
          ? [state.activeTrack[state.activeTrack.length - 1].lat, state.activeTrack[state.activeTrack.length - 1].lon]
          : state.waypoints.length > 0 ? [state.waypoints[0].lat, state.waypoints[0].lon] : [-17.6680, -71.3720];

        if (!isLeafletAvailable) { initOfflineFallbackPlotter(initialCenter); return; }

        mapEngine = L.map("map", { center: initialCenter, zoom: 13, zoomControl: false, attributionControl: true });
        tileLayers.osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OSM" });
        tileLayers.satellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "© Esri" });

        const OfflineChartLayer = L.GridLayer.extend({
          createTile: function (coords) {
            const tile = document.createElement("canvas"), size = this.getTileSize();
            tile.width = size.x; tile.height = size.y;
            const ctx = tile.getContext("2d"), isNight = state.theme === "night";
            ctx.fillStyle = isNight ? "#090d11" : "#e7f0f4";
            ctx.fillRect(0, 0, size.x, size.y);
            ctx.strokeStyle = isNight ? "rgba(255, 176, 0, 0.14)" : "rgba(15, 76, 117, 0.16)";
            ctx.lineWidth = 1;
            for (let i = 1; i < 4; i++) {
              const p = (size.x / 4) * i;
              ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, size.y); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(size.x, p); ctx.stroke();
            }
            ctx.strokeStyle = isNight ? "rgba(255, 130, 0, 0.38)" : "rgba(12, 25, 36, 0.35)";
            ctx.lineWidth = 1.5; ctx.strokeRect(0, 0, size.x, size.y);
            const n = Math.pow(2, coords.z), lon = (coords.x / n) * 360 - 180;
            const lat = Math.atan(Math.sinh(Math.PI * (1 - (2 * coords.y) / n))) * (180 / Math.PI);
            ctx.fillStyle = isNight ? "rgba(255, 176, 0, 0.72)" : "rgba(12, 25, 36, 0.65)";
            ctx.font = "bold 10px monospace";
            ctx.fillText(`${lat.toFixed(3)}°, ${lon.toFixed(3)}°`, 6, 14);
            return tile;
          }
        });
        offlineGridLayer = new OfflineChartLayer({ maxZoom: 19, attribution: "Carta Offline" });
        tileLayers.offline = offlineGridLayer;

        [tileLayers.osm, tileLayers.satellite].forEach((tl) => {
          tl.on("tileerror", () => {
            if (!tileWarnShown) { tileWarnShown = true; showToast("Sin acceso a mapas online. Cambia a 'Carta Offline' en CAPAS."); }
          });
        });

        setBaseLayer(state.baseLayer, false);
        L.control.scale({ metric: true, imperial: false, position: "bottomleft" }).addTo(mapEngine);

        accuracyCircle = L.circle(initialCenter, { radius: 0, color: "#0284c7", weight: 1.5, dashArray: "4 4", fillColor: "#0ea5e9", fillOpacity: 0.14 }).addTo(mapEngine);
        activeTrackPolyline = L.polyline([], { color: "#ff5a1f", weight: 4, opacity: 0.95 }).addTo(mapEngine);
        historyOverlayPolyline = L.polyline([], { color: "#0284c7", weight: 3.5, dashArray: "8 6", opacity: 0.9 }).addTo(mapEngine);
        gotoPolyline = L.polyline([], { color: "#f59e0b", weight: 3, dashArray: "6 6", opacity: 0.95 }).addTo(mapEngine);
        waypointMarkersLayer = L.layerGroup().addTo(mapEngine);
        userMarker = L.marker(initialCenter, { icon: createVesselIcon(0), zIndexOffset: 1000 });

        mapEngine.on("dragstart", () => { if (state.followMe) { state.followMe = false; updateCenterButtonUI(); } });
        mapEngine.on("click", (e) => {
          if (state.tapMarkMode) { toggleTapMarkMode(false); openWaypointModal(null, { lat: e.latlng.lat, lon: e.latlng.lng, source: "MAPA" }); }
        });
        mapEngine.on("contextmenu", (e) => openWaypointModal(null, { lat: e.latlng.lat, lon: e.latlng.lng, source: "MAPA" }));

        renderActiveTrackOnMap();
        renderWaypointsOnMap();
      }

      function initOfflineFallbackPlotter(initialCenter) {
        fallbackView.lat = initialCenter[0]; fallbackView.lon = initialCenter[1];
        const mapEl = document.getElementById("map");
        fallbackCanvas = document.createElement("canvas");
        fallbackCanvas.style.width = "100%"; fallbackCanvas.style.height = "100%"; fallbackCanvas.style.display = "block";
        mapEl.appendChild(fallbackCanvas);
        let dragging = false, lastX = 0, lastY = 0, moved = false;
        fallbackCanvas.addEventListener("pointerdown", (e) => { dragging = true; moved = false; lastX = e.clientX; lastY = e.clientY; });
        window.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          const dx = e.clientX - lastX, dy = e.clientY - lastY;
          if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
          lastX = e.clientX; lastY = e.clientY;
          const scale = Math.pow(2, fallbackView.zoom) * 256 / 360;
          fallbackView.lon -= dx / scale; fallbackView.lat += dy / (scale * Math.cos(toRad(fallbackView.lat)));
          if (state.followMe && moved) { state.followMe = false; updateCenterButtonUI(); }
          drawFallbackCanvas();
        });
        window.addEventListener("pointerup", (e) => {
          if (dragging && !moved && state.tapMarkMode) {
            const rect = fallbackCanvas.getBoundingClientRect();
            const pt = screenToLatLonFallback(e.clientX - rect.left, e.clientY - rect.top);
            toggleTapMarkMode(false); openWaypointModal(null, { lat: pt.lat, lon: pt.lon, source: "MAPA" });
          }
          dragging = false;
        });
        window.addEventListener("resize", drawFallbackCanvas);
        drawFallbackCanvas();
        showToast("Modo Plotter Offline activado.");
      }

      function screenToLatLonFallback(px, py) {
        const w = fallbackCanvas.width, h = fallbackCanvas.height, scale = Math.pow(2, fallbackView.zoom) * 256 / 360;
        return { lat: fallbackView.lat - (py - h / 2) / (scale * Math.cos(toRad(fallbackView.lat))), lon: fallbackView.lon + (px - w / 2) / scale };
      }

      function latLonToScreenFallback(lat, lon) {
        const w = fallbackCanvas.width, h = fallbackCanvas.height, scale = Math.pow(2, fallbackView.zoom) * 256 / 360;
        return { x: w / 2 + (lon - fallbackView.lon) * scale, y: h / 2 - (lat - fallbackView.lat) * scale * Math.cos(toRad(fallbackView.lat)) };
      }

      function drawFallbackCanvas() {
        if (!fallbackCanvas) return;
        const rect = fallbackCanvas.parentElement.getBoundingClientRect();
        fallbackCanvas.width = Math.max(300, Math.floor(rect.width));
        fallbackCanvas.height = Math.max(200, Math.floor(rect.height));
        const ctx = fallbackCanvas.getContext("2d"), isNight = state.theme === "night";
        ctx.fillStyle = isNight ? "#090d11" : "#e7f0f4";
        ctx.fillRect(0, 0, fallbackCanvas.width, fallbackCanvas.height);
        ctx.strokeStyle = isNight ? "rgba(255, 176, 0, 0.16)" : "rgba(12, 25, 36, 0.14)";
        ctx.lineWidth = 1;
        for (let x = 0; x < fallbackCanvas.width; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, fallbackCanvas.height); ctx.stroke(); }
        for (let y = 0; y < fallbackCanvas.height; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(fallbackCanvas.width, y); ctx.stroke(); }
        if (state.activeTrack.length > 1) {
          ctx.strokeStyle = "#ff5a1f"; ctx.lineWidth = 3.5; ctx.beginPath();
          state.activeTrack.forEach((p, idx) => { const s = latLonToScreenFallback(p.lat, p.lon); if (idx === 0) ctx.moveTo(s.x, s.y); else ctx.lineTo(s.x, s.y); });
          ctx.stroke();
        }
        state.waypoints.forEach((wpt) => {
          const s = latLonToScreenFallback(wpt.lat, wpt.lon);
          ctx.fillStyle = wpt.color || getCategoryById(wpt.category).color;
          ctx.beginPath(); ctx.arc(s.x, s.y, 7, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = isNight ? "#ffb000" : "#07121a"; ctx.font = "bold 11px monospace";
          ctx.fillText(wpt.name, s.x + 10, s.y + 4);
        });
        if (state.currentPos) {
          const s = latLonToScreenFallback(state.currentPos.lat, state.currentPos.lon);
          ctx.fillStyle = "#0284c7"; ctx.beginPath(); ctx.arc(s.x, s.y, 8, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 2.5; ctx.stroke();
        }
      }

      function createVesselIcon(headingDeg) {
        const rot = Number.isFinite(headingDeg) ? headingDeg : 0;
        const svg = `<div style="transform: rotate(${rot}deg); width: 32px; height: 32px; display:flex; align-items:center; justify-content:center;">
          <svg width="28" height="28" viewBox="0 0 28 28">
            <circle cx="14" cy="14" r="12" fill="rgba(2, 132, 199, 0.22)" stroke="#0284c7" stroke-width="1.5"/>
            <path d="M14 3 L21 22 L14 18 L7 22 Z" fill="#0052cc" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
          </svg></div>`;
        return L.divIcon({ html: svg, className: "wpt-div-icon", iconSize: [32, 32], iconAnchor: [16, 16] });
      }

      function createWaypointDivIcon(wpt) {
        const cat = getCategoryById(wpt.category), color = wpt.color || cat.color;
        const html = `<div style="display:flex; flex-direction:column; align-items:center; transform:translate(-50%, -88%);">
          <div style="background:${color}; color:#fff; border:2px solid #07121a; border-radius:6px; padding:1px 5px; font-family:monospace; font-size:10px; font-weight:900; white-space:nowrap; box-shadow:0 2px 4px rgba(0,0,0,0.4);">${cat.iconChar} ${escapeHtml(wpt.name)}</div>
          <div style="width:12px; height:12px; border-radius:50%; background:${color}; border:2px solid #fff; box-shadow:0 0 0 1.5px #07121a; margin-top:2px;"></div>
        </div>`;
        return L.divIcon({ html, className: "wpt-div-icon", iconSize: [0, 0], iconAnchor: [0, 0] });
      }

      function setBaseLayer(layerKey, notify = true) {
        state.baseLayer = layerKey;
        if (isLeafletAvailable && mapEngine) {
          Object.values(tileLayers).forEach((tl) => { if (mapEngine.hasLayer(tl)) mapEngine.removeLayer(tl); });
          if (tileLayers[layerKey]) tileLayers[layerKey].addTo(mapEngine);
        }
        document.querySelectorAll(".layer-option").forEach((btn) => btn.classList.toggle("selected", btn.dataset.layer === layerKey));
        const labelMap = { osm: "OSM", satellite: "SAT", offline: "OFFLINE" };
        document.getElementById("layersBtnLabel").textContent = `CAPAS (${labelMap[layerKey] || "MAP"})`;
        saveState();
        if (notify) showToast(`Capa activa: ${layerKey === "osm" ? "Costero OSM" : layerKey === "satellite" ? "Satélite" : "Carta Offline"}`);
      }

      function renderActiveTrackOnMap() {
        if (fallbackCanvas) { drawFallbackCanvas(); return; }
        if (activeTrackPolyline) activeTrackPolyline.setLatLngs(state.activeTrack.map((p) => [p.lat, p.lon]));
      }

      function renderWaypointsOnMap() {
        if (fallbackCanvas) { drawFallbackCanvas(); return; }
        if (!waypointMarkersLayer) return;
        waypointMarkersLayer.clearLayers();
        state.waypoints.forEach((wpt) => {
          const cat = getCategoryById(wpt.category);
          const marker = L.marker([wpt.lat, wpt.lon], { icon: createWaypointDivIcon(wpt) });
          const metaParts = [];
          if (wpt.perfil) metaParts.push(`Perfil: <b>${escapeHtml(wpt.perfil)}</b>`);
          if (wpt.depth !== null && wpt.depth !== "" && !Number.isNaN(Number(wpt.depth))) metaParts.push(`Prof/Cota: <b>${wpt.depth} m</b>`);
          if (wpt.temp) metaParts.push(`Obs: <b>${escapeHtml(wpt.temp)}</b>`);
          const distStr = state.currentPos ? (() => {
            const dKm = calcDistanceKm(state.currentPos.lat, state.currentPos.lon, wpt.lat, wpt.lon);
            const brg = calcBearingDeg(state.currentPos.lat, state.currentPos.lon, wpt.lat, wpt.lon);
            return `<br/>Dist: <b>${formatDistanceShort(dKm)}</b> · Rumbo: <b>${Math.round(brg)}° ${getCompassCardinal(brg)}</b>`;
          })() : "";
          marker.bindPopup(`<div style="font-family:system-ui,sans-serif; min-width:190px; color:#07121a;">
            <div style="font-weight:900; font-size:13px;">${escapeHtml(wpt.name)}</div>
            <div style="font-size:11px; font-weight:700; color:${wpt.color || cat.color}; margin-bottom:4px;">${escapeHtml(cat.label)}</div>
            <div style="font-family:monospace; font-size:11px; background:#eef3f1; padding:3px 5px; border-radius:4px;">${escapeHtml(formatCoords(wpt.lat, wpt.lon))}</div>
            <div style="font-size:11px; margin-top:4px;">${metaParts.join(" · ")}${wpt.notes ? `<div style="margin-top:3px; color:#334155;">${escapeHtml(wpt.notes)}</div>` : ""}${distStr}</div>
            <div style="display:flex; gap:5px; margin-top:7px;">
              <button type="button" onclick="window.__bionavGoto('${wpt.id}')" style="flex:1; padding:4px 6px; border:1.5px solid #07121a; background:#ea580c; color:#fff; font-weight:800; border-radius:4px; cursor:pointer; font-size:11px;">IR (GoTo)</button>
              <button type="button" onclick="window.__bionavEdit('${wpt.id}')" style="padding:4px 7px; border:1.5px solid #07121a; background:#fff; font-weight:800; border-radius:4px; cursor:pointer; font-size:11px;">Editar</button>
            </div></div>`);
          marker.addTo(waypointMarkersLayer);
        });
      }

      function showHttpsWarning(msg) {
        if (state.httpsWarningDismissed || state.simActive) return;
        const b = document.getElementById("httpsWarningBanner");
        if (msg) document.getElementById("httpsWarningText").textContent = msg;
        b.classList.add("visible");
      }
      function hideHttpsWarning() { document.getElementById("httpsWarningBanner").classList.remove("visible"); }

      function updateModeSwitchUI() {
        document.getElementById("btnModeReal").classList.toggle("active-real", !state.simActive);
        document.getElementById("btnModeSim").classList.toggle("active-sim", state.simActive);
      }

      function startRealGPS() {
        stopSimulation(false);
        state.httpsWarningDismissed = false;
        updateModeSwitchUI();
        if (!("geolocation" in navigator)) { state.gpsMode = "error"; updateTopTelemetryUI(); showHttpsWarning("⚠ GPS no soportado. Usa SIMULACIÓN."); return; }
        if (!window.isSecureContext) { state.gpsMode = "blocked"; updateTopTelemetryUI(); showHttpsWarning("⚠ GPS bloqueado (requiere HTTPS). Usa SIMULACIÓN."); return; }
        state.gpsMode = "searching"; updateTopTelemetryUI();
        if (watchId !== null) { navigator.geolocation.clearWatch(watchId); watchId = null; }
        watchId = navigator.geolocation.watchPosition(
          (pos) => {
            if (state.simActive) return;
            hideHttpsWarning();
            const c = pos.coords;
            state.gpsMode = "real";
            handleIncomingFix({
              lat: c.latitude, lon: c.longitude,
              alt: typeof c.altitude === "number" ? c.altitude : null,
              accuracy: typeof c.accuracy === "number" ? c.accuracy : null,
              speed: typeof c.speed === "number" && c.speed >= 0 ? c.speed : null,
              heading: typeof c.heading === "number" && !Number.isNaN(c.heading) ? c.heading : null,
              timestamp: pos.timestamp || Date.now()
            });
          },
          (err) => {
            if (state.simActive) return;
            const m = String(err.message || "").toLowerCase();
            if (m.includes("secure") || m.includes("https") || !window.isSecureContext || err.code === 1) {
              state.gpsMode = "blocked";
              showHttpsWarning("⚠ GPS bloqueado (requiere HTTPS o permiso). Usa SIMULACIÓN.");
            } else {
              state.gpsMode = "error";
              showToast("Sin señal GPS disponible. Puedes cambiar a SIMULACIÓN.");
            }
            updateTopTelemetryUI();
          },
          { enableHighAccuracy: true, maximumAge: 1000, timeout: 10000 }
        );
      }

      function startSimulation() {
        if (watchId !== null && "geolocation" in navigator) { navigator.geolocation.clearWatch(watchId); watchId = null; }
        state.simActive = true; state.gpsMode = "sim"; simSegIdx = 0; simSegProgress = 0;
        hideHttpsWarning(); updateModeSwitchUI();
        document.getElementById("simBar").classList.add("visible");
        state.followMe = true; updateCenterButtonUI();
        emitSimTick();
        if (simTimerId) clearInterval(simTimerId);
        simTimerId = setInterval(emitSimTick, 1000);
        showToast("Modo Simulación activo (Bahía de Ilo y Punta Coles).");
      }

      function stopSimulation(restartReal = true) {
        state.simActive = false;
        if (simTimerId) { clearInterval(simTimerId); simTimerId = null; }
        updateModeSwitchUI();
        document.getElementById("simBar").classList.remove("visible");
        if (restartReal) startRealGPS();
      }

      function emitSimTick() {
        const a = SIM_ROUTE[simSegIdx], b = SIM_ROUTE[(simSegIdx + 1) % SIM_ROUTE.length];
        const segDistKm = calcDistanceKm(a.lat, a.lon, b.lat, b.lon);
        const speedMps = (a.speed + (b.speed - a.speed) * simSegProgress) * state.simSpeedMult;
        simSegProgress += segDistKm > 0 ? (speedMps / 1000) / segDistKm : 1;
        while (simSegProgress >= 1) { simSegProgress -= 1; simSegIdx = (simSegIdx + 1) % SIM_ROUTE.length; }
        const p1 = SIM_ROUTE[simSegIdx], p2 = SIM_ROUTE[(simSegIdx + 1) % SIM_ROUTE.length];
        const lat = p1.lat + (p2.lat - p1.lat) * simSegProgress + (Math.random() - 0.5) * 0.000028;
        const lon = p1.lon + (p2.lon - p1.lon) * simSegProgress + (Math.random() - 0.5) * 0.000028;
        handleIncomingFix({
          lat, lon, alt: p1.alt + (p2.alt - p1.alt) * simSegProgress,
          accuracy: 2.8 + Math.random() * 2.2,
          speed: p1.speed + (p2.speed - p1.speed) * simSegProgress,
          heading: calcBearingDeg(p1.lat, p1.lon, p2.lat, p2.lon),
          timestamp: Date.now()
        });
      }

      function handleIncomingFix(fix) {
        if (state.currentPos) {
          const dtSec = Math.max(0.1, (fix.timestamp - state.currentPos.timestamp) / 1000);
          const dMeters = calcDistanceKm(state.currentPos.lat, state.currentPos.lon, fix.lat, fix.lon) * 1000;
          if (fix.speed === null && dMeters > 0.6) fix.speed = dMeters / dtSec;
          if (fix.heading === null && dMeters > 1.5) fix.heading = calcBearingDeg(state.currentPos.lat, state.currentPos.lon, fix.lat, fix.lon);
        }
        if (fix.heading === null && state.currentPos && state.currentPos.heading !== null) fix.heading = state.currentPos.heading;
        state.prevPos = state.currentPos; state.currentPos = fix;
        if (state.trackStatus === "recording") recordTrackVertex(fix);
        updatePositionOnMap(fix);
        updateTopTelemetryUI();
        updateGotoNavigationUI();
        if (document.getElementById("gpsDrawer").classList.contains("open") && document.getElementById("pane-waypoints").classList.contains("active")) {
          renderWaypointsList();
        }
      }

      function updatePositionOnMap(fix) {
        if (fallbackCanvas) {
          if (state.followMe) { fallbackView.lat = fix.lat; fallbackView.lon = fix.lon; }
          drawFallbackCanvas(); return;
        }
        if (!mapEngine || !userMarker) return;
        const latlng = [fix.lat, fix.lon];
        if (!mapEngine.hasLayer(userMarker)) userMarker.addTo(mapEngine);
        userMarker.setLatLng(latlng); userMarker.setIcon(createVesselIcon(fix.heading));
        if (accuracyCircle) { accuracyCircle.setLatLng(latlng); accuracyCircle.setRadius(fix.accuracy || 0); }
        if (state.followMe) mapEngine.setView(latlng, mapEngine.getZoom(), { animate: true, duration: 0.4 });
      }

      function recordTrackVertex(fix) {
        const now = Date.now();
        if (state.lastTrackTickMs) state.trackDurationMs += (now - state.lastTrackTickMs);
        state.lastTrackTickMs = now;
        const pts = state.activeTrack;
        let shouldPush = false, segKm = 0;
        if (pts.length === 0) shouldPush = true;
        else {
          const last = pts[pts.length - 1];
          segKm = calcDistanceKm(last.lat, last.lon, fix.lat, fix.lon);
          if (segKm * 1000 >= 2.0 || (now - new Date(last.timestamp).getTime()) >= 10000) shouldPush = true;
        }
        const spd = fix.speed || 0;
        if (spd < 55 && spd > state.trackMaxSpeedMps) state.trackMaxSpeedMps = spd;
        if (shouldPush) {
          if (pts.length > 0 && segKm < 2.0) state.trackDistanceKm += segKm;
          pts.push({ lat: fix.lat, lon: fix.lon, alt: fix.alt, accuracy: fix.accuracy, speed: fix.speed, heading: fix.heading, timestamp: toLocalISOString(fix.timestamp) });
          renderActiveTrackOnMap(); saveState();
        }
        updateTrackHUD();
      }

      function startOrResumeTrack() {
        if (state.trackStatus === "idle") { state.activeTrack = []; state.trackDistanceKm = 0; state.trackDurationMs = 0; state.trackMaxSpeedMps = 0; }
        state.trackStatus = "recording"; state.lastTrackTickMs = Date.now();
        if (state.currentPos) recordTrackVertex(state.currentPos);
        syncWakeLock(); updateTrackHUD(); saveState(); showToast("Grabación de track iniciada.");
      }

      function pauseTrack() {
        if (state.trackStatus !== "recording") return;
        if (state.lastTrackTickMs) state.trackDurationMs += (Date.now() - state.lastTrackTickMs);
        state.lastTrackTickMs = null; state.trackStatus = "paused";
        syncWakeLock(); updateTrackHUD(); saveState(); showToast("Track en pausa.");
      }

      function stopAndSaveTrack() {
        if (state.trackStatus === "idle" && state.activeTrack.length === 0) { showToast("No hay recorrido activo para guardar."); return; }
        if (state.trackStatus === "recording" && state.lastTrackTickMs) state.trackDurationMs += (Date.now() - state.lastTrackTickMs);
        state.lastTrackTickMs = null;
        if (state.activeTrack.length < 2) {
          if (confirm("El track tiene menos de 2 vértices. ¿Deseas descartarlo?")) clearActiveTrack(false);
          return;
        }
        const defaultName = `Salida ${formatLocalHM()}`;
        const sessionName = prompt("Nombre para guardar esta salida / track en el historial:", defaultName);
        if (sessionName === null) return;
        const avgMps = state.trackDurationMs > 0 ? (state.trackDistanceKm * 1000) / (state.trackDurationMs / 1000) : 0;
        const session = {
          id: `trk_${Date.now()}`, name: sessionName.trim() || defaultName,
          createdAt: state.activeTrack[0].timestamp, endedAt: state.activeTrack[state.activeTrack.length - 1].timestamp,
          distanceKm: state.trackDistanceKm, durationMs: state.trackDurationMs, avgSpeedMps: avgMps, maxSpeedMps: state.trackMaxSpeedMps,
          points: [...state.activeTrack], waypointsSnapshot: state.waypoints.map((w) => ({ ...w }))
        };
        state.history.unshift(session); saveHistory(); clearActiveTrack(false); renderHistoryList();
        showToast(`Salida "${session.name}" guardada en Historial.`);
      }

      function clearActiveTrack(ask = true) {
        if (ask && state.activeTrack.length > 0 && !confirm("¿Limpiar y descartar el track actual sin guardar?")) return;
        state.trackStatus = "idle"; state.activeTrack = []; state.trackDistanceKm = 0; state.trackDurationMs = 0; state.trackMaxSpeedMps = 0; state.lastTrackTickMs = null;
        syncWakeLock(); renderActiveTrackOnMap(); updateTrackHUD(); saveState();
      }

      function openWaypointModal(editId = null, manualCoords = null) {
        const form = document.getElementById("wptForm");
        form.reset(); document.getElementById("wptEditId").value = editId || "";
        selectedProfileChips.clear();
        const nameInput = document.getElementById("wptNameInput");

        if (editId) {
          const wpt = state.waypoints.find((w) => w.id === editId);
          if (!wpt) return;
          nameInput.dataset.userEdited = "true";
          document.getElementById("wptModalTitle").textContent = `EDITAR ${wpt.name}`;
          document.getElementById("wptSourceTag").textContent = "GUARDADO";
          pendingWptCoords = { lat: wpt.lat, lon: wpt.lon, alt: wpt.alt, accuracy: wpt.accuracy };
          nameInput.value = wpt.name;
          const savedProfile = wpt.perfil_id || activeProfileKey;
          if (Array.isArray(wpt.etiquetas)) {
            wpt.etiquetas.forEach((et) => selectedProfileChips.add(et));
          }
          syncProfileSelector(savedProfile);
          populateCategoriesForProfile(savedProfile, wpt.category);
          selectedSwatchColor = wpt.color || getCategoryById(wpt.category).color;
          renderSwatches();
          document.getElementById("wptDepthInput").value = wpt.depth ?? "";
          document.getElementById("wptTempInput").value = wpt.temp || "";
          document.getElementById("wptNotesInput").value = wpt.comentarios ?? wpt.notes ?? "";
        } else {
          document.getElementById("wptModalTitle").textContent = "MARCAR WAYPOINT";
          if (manualCoords) {
            pendingWptCoords = { lat: manualCoords.lat, lon: manualCoords.lon, alt: null, accuracy: null };
            document.getElementById("wptSourceTag").textContent = manualCoords.source || "MAPA";
          } else if (state.currentPos) {
            pendingWptCoords = { ...state.currentPos };
            document.getElementById("wptSourceTag").textContent = state.simActive ? "SIMULACIÓN" : "GPS REAL";
          } else {
            const c = isLeafletAvailable && mapEngine ? mapEngine.getCenter() : { lat: fallbackView.lat, lng: fallbackView.lon };
            pendingWptCoords = { lat: c.lat, lon: c.lng, alt: null, accuracy: null };
            document.getElementById("wptSourceTag").textContent = "CENTRO MAPA";
          }
          const preferredProfile = typeof obtenerPerfilGuardado === "function" ? obtenerPerfilGuardado() : activeProfileKey;
          syncProfileSelector(preferredProfile);
          const initialCatObj = populateCategoriesForProfile(preferredProfile);
          nameInput.dataset.userEdited = "false";
          nameInput.value = getSuggestedCodeForCurrentForm(initialCatObj ? initialCatObj.label : "");
        }
        document.getElementById("wptModalCoords").textContent = formatCoords(pendingWptCoords.lat, pendingWptCoords.lon);
        openModal("modalWaypoint");
        setTimeout(() => nameInput.focus(), 100);
      }

      function renderSwatches() {
        const wrap = document.getElementById("wptColorSwatches");
        wrap.innerHTML = "";
        SWATCH_COLORS.forEach((col) => {
          const btn = document.createElement("button");
          btn.type = "button"; btn.className = "swatch-btn" + (selectedSwatchColor === col ? " selected" : "");
          btn.style.background = col; btn.textContent = selectedSwatchColor === col ? "✓" : "";
          btn.addEventListener("click", () => { selectedSwatchColor = col; renderSwatches(); });
          wrap.appendChild(btn);
        });
      }

      function saveWaypointFromModal(e) {
        e.preventDefault();
        if (!pendingWptCoords) return;
        const editId = document.getElementById("wptEditId").value;
        const name = document.getElementById("wptNameInput").value.trim() || "WPT-01";
        const category = document.getElementById("wptCatSelect").value;
        const depthVal = document.getElementById("wptDepthInput").value.trim();
        const temp = document.getElementById("wptTempInput").value.trim();
        const notes = document.getElementById("wptNotesInput").value.trim();
        const etiquetasArr = Array.from(selectedProfileChips);
        const perfilLabel = getProfileLabel(activeProfileKey);

        if (editId) {
          const idx = state.waypoints.findIndex((w) => w.id === editId);
          if (idx !== -1) {
            state.waypoints[idx] = {
              ...state.waypoints[idx],
              name,
              category,
              color: selectedSwatchColor,
              depth: depthVal === "" ? null : Number(depthVal),
              temp,
              notes,
              comentarios: notes,
              perfil_id: activeProfileKey,
              perfil: perfilLabel,
              etiquetas: etiquetasArr,
              etiqueta_texto: etiquetasArr.join(" + ")
            };
          }
          showToast(`Waypoint "${name}" actualizado.`);
        } else {
          const nuevoBase = {
            id: `wpt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            name,
            category,
            color: selectedSwatchColor,
            lat: pendingWptCoords.lat,
            lon: pendingWptCoords.lon,
            alt: pendingWptCoords.alt ?? null,
            accuracy: pendingWptCoords.accuracy ?? null,
            depth: depthVal === "" ? null : Number(depthVal),
            temp,
            notes,
            timestamp: toLocalISOString()
          };
          const puntoFinal = typeof enriquecerPuntoConMuestreo === "function"
            ? enriquecerPuntoConMuestreo(nuevoBase, { perfilKey: activeProfileKey, etiquetas: etiquetasArr, comentarios: notes })
            : { ...nuevoBase, perfil_id: activeProfileKey, perfil: perfilLabel, etiquetas: etiquetasArr, etiqueta_texto: etiquetasArr.join(" + "), comentarios: notes };
          state.waypoints.unshift(puntoFinal);
          showToast(`Waypoint "${name}" guardado.`);
        }
        closeModal("modalWaypoint"); saveState(); renderWaypointsOnMap(); renderWaypointsList(); updateGotoNavigationUI(); drawDepthProfile();
      }

      function deleteWaypoint(id) {
        const wpt = state.waypoints.find((w) => w.id === id);
        if (!wpt || !confirm(`¿Eliminar waypoint "${wpt.name}"?`)) return;
        state.waypoints = state.waypoints.filter((w) => w.id !== id);
        if (state.gotoWaypointId === id) state.gotoWaypointId = null;
        saveState(); renderWaypointsOnMap(); renderWaypointsList(); updateGotoNavigationUI(); drawDepthProfile();
        showToast("Waypoint eliminado.");
      }

      function centerOnWaypoint(id) {
        const wpt = state.waypoints.find((w) => w.id === id);
        if (!wpt) return;
        state.followMe = false; updateCenterButtonUI();
        if (isLeafletAvailable && mapEngine) mapEngine.setView([wpt.lat, wpt.lon], Math.max(mapEngine.getZoom(), 16), { animate: true });
        else if (fallbackCanvas) { fallbackView.lat = wpt.lat; fallbackView.lon = wpt.lon; drawFallbackCanvas(); }
        closeDrawer();
      }

      function startGotoWaypoint(id) {
        const wpt = state.waypoints.find((w) => w.id === id);
        if (!wpt) return;
        state.gotoWaypointId = id; saveState(); updateGotoNavigationUI(); closeDrawer();
        if (isLeafletAvailable && mapEngine) mapEngine.closePopup();
        showToast(`Navegando hacia ${wpt.name}`);
      }

      function cancelGoto() { state.gotoWaypointId = null; saveState(); updateGotoNavigationUI(); }

      function updateGotoNavigationUI() {
        const banner = document.getElementById("gotoBanner"), wpt = state.waypoints.find((w) => w.id === state.gotoWaypointId);
        if (!wpt) { banner.classList.remove("visible"); if (gotoPolyline) gotoPolyline.setLatLngs([]); return; }
        banner.classList.add("visible");
        document.getElementById("gotoTargetTitle").textContent = `IR A: ${wpt.name} (${getCategoryById(wpt.category).prefix})`;
        if (state.currentPos) {
          const dKm = calcDistanceKm(state.currentPos.lat, state.currentPos.lon, wpt.lat, wpt.lon);
          const brg = calcBearingDeg(state.currentPos.lat, state.currentPos.lon, wpt.lat, wpt.lon);
          document.getElementById("gotoStats").textContent = `${formatDistanceShort(dKm)} (${(dKm / 1.852).toFixed(2)} mn) · BRG ${Math.round(brg)}° ${getCompassCardinal(brg)}`;
          document.getElementById("gotoArrowSvg").style.transform = `rotate(${brg}deg)`;
          if (gotoPolyline) gotoPolyline.setLatLngs([[state.currentPos.lat, state.currentPos.lon], [wpt.lat, wpt.lon]]);
        } else {
          document.getElementById("gotoStats").textContent = `Esperando posición GPS...`;
          if (gotoPolyline) gotoPolyline.setLatLngs([]);
        }
      }

      window.__bionavGoto = startGotoWaypoint;
      window.__bionavEdit = (id) => openWaypointModal(id);

      function mapCategoryFromText(text) {
        const t = String(text || "").toLowerCase();
        for (const cat of getAllKnownCategories()) {
          if (t.includes(cat.id) || t.includes(cat.prefix.toLowerCase()) || t.includes(cat.label.toLowerCase())) return cat.id;
        }
        return "bentonico";
      }

      function parseCSVLines(csvText) {
        const lines = []; let row = [], cell = "", inQuotes = false;
        const clean = csvText.replace(/^\uFEFF/, "");
        for (let i = 0; i < clean.length; i++) {
          const ch = clean[i], next = clean[i + 1];
          if (inQuotes) {
            if (ch === '"' && next === '"') { cell += '"'; i++; }
            else if (ch === '"') inQuotes = false;
            else cell += ch;
          } else {
            if (ch === '"') inQuotes = true;
            else if (ch === ",") { row.push(cell); cell = ""; }
            else if (ch === "\n" || ch === "\r") {
              if (ch === "\r" && next === "\n") i++;
              row.push(cell);
              if (row.some((c) => c.trim() !== "")) lines.push(row);
              row = []; cell = "";
            } else cell += ch;
          }
        }
        if (cell.length > 0 || row.length > 0) { row.push(cell); if (row.some((c) => c.trim() !== "")) lines.push(row); }
        return lines;
      }

      function handleImportFile(file) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const text = String(reader.result || ""), ext = file.name.split(".").pop().toLowerCase();
            let importedWpts = [], importedTracks = [];
            if (ext === "gpx") {
              const doc = new DOMParser().parseFromString(text, "text/xml");
              doc.querySelectorAll("wpt").forEach((node, idx) => {
                const lat = parseFloat(node.getAttribute("lat")), lon = parseFloat(node.getAttribute("lon"));
                if (Number.isNaN(lat) || Number.isNaN(lon)) return;
                const name = node.querySelector("name")?.textContent?.trim() || `IMP-${idx + 1}`;
                const typeTxt = node.querySelector("type, cmt")?.textContent || "", desc = node.querySelector("desc")?.textContent || "";
                const eleVal = parseFloat(node.querySelector("ele")?.textContent), catId = mapCategoryFromText(`${typeTxt} ${name}`);
                importedWpts.push({
                  id: `wpt_imp_${Date.now()}_${idx}`, name, category: catId, color: getCategoryById(catId).color,
                  lat, lon, alt: Number.isNaN(eleVal) ? null : eleVal, accuracy: null, depth: null, temp: "",
                  notes: desc, comentarios: desc, timestamp: node.querySelector("time")?.textContent || toLocalISOString()
                });
              });
              doc.querySelectorAll("trk").forEach((trkNode, tIdx) => {
                const trkName = trkNode.querySelector("name")?.textContent?.trim() || `${file.name} #${tIdx + 1}`, pts = [];
                trkNode.querySelectorAll("trkpt").forEach((pt) => {
                  const lat = parseFloat(pt.getAttribute("lat")), lon = parseFloat(pt.getAttribute("lon"));
                  if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
                    const eleVal = parseFloat(pt.querySelector("ele")?.textContent);
                    pts.push({ lat, lon, alt: Number.isNaN(eleVal) ? null : eleVal, accuracy: null, speed: null, heading: null, timestamp: pt.querySelector("time")?.textContent || toLocalISOString() });
                  }
                });
                if (pts.length >= 2) importedTracks.push({ name: trkName, pts });
              });
            } else if (ext === "geojson" || ext === "json") {
              const gj = JSON.parse(text), features = gj.type === "FeatureCollection" ? gj.features : gj.type === "Feature" ? [gj] : [];
              features.forEach((f, idx) => {
                if (!f || !f.geometry) return;
                const p = f.properties || {};
                if (f.geometry.type === "Point" && Array.isArray(f.geometry.coordinates)) {
                  const [lon, lat] = f.geometry.coordinates;
                  if (typeof lat !== "number" || typeof lon !== "number") return;
                  const name = p.nombre || p.name || `IMP-${idx + 1}`, catId = mapCategoryFromText(p.categoria || p.category || name);
                  const noteVal = p.comentarios ?? p.notas ?? p.description ?? "";
                  importedWpts.push({
                    id: `wpt_imp_${Date.now()}_${idx}`, name, category: catId, color: getCategoryById(catId).color,
                    lat, lon, alt: typeof p.alt_m === "number" ? p.alt_m : null, accuracy: typeof p.precision_m === "number" ? p.precision_m : null,
                    depth: p.profundidad_cota_m ?? null, temp: p.observacion_rapida || "", notes: noteVal, comentarios: noteVal,
                    perfil_id: p.perfil_id || "", perfil: p.perfil || "", etiquetas: Array.isArray(p.etiquetas) ? p.etiquetas : [],
                    timestamp: p.timestamp_iso || toLocalISOString()
                  });
                } else if (f.geometry.type === "LineString" || f.geometry.type === "Polygon") {
                  const rawRing = f.geometry.type === "LineString" ? f.geometry.coordinates : (f.geometry.coordinates[0] || []);
                  const pts = rawRing.filter((c) => Array.isArray(c) && c.length >= 2).map(([lon, lat]) => ({
                    lat, lon, alt: null, accuracy: null, speed: null, heading: null, timestamp: p.inicio_iso || toLocalISOString()
                  }));
                  if (pts.length >= 2) importedTracks.push({ name: p.nombre || p.name || file.name, pts });
                }
              });
            } else if (ext === "csv") {
              const rows = parseCSVLines(text);
              if (rows.length > 1) {
                const hdr = rows[0].map((h) => h.trim().toLowerCase()), idxOf = (col) => hdr.indexOf(col), trkPts = [];
                for (let r = 1; r < rows.length; r++) {
                  const cols = rows[r], lat = parseFloat(cols[idxOf("lat")]), lon = parseFloat(cols[idxOf("lon")]);
                  if (Number.isNaN(lat) || Number.isNaN(lon)) continue;
                  const tipo = (cols[idxOf("tipo")] || "waypoint").toLowerCase();
                  if (tipo === "trackpoint") {
                    trkPts.push({
                      lat, lon, alt: parseFloat(cols[idxOf("alt_m")]) || null, accuracy: parseFloat(cols[idxOf("precision_m")]) || null,
                      speed: parseFloat(cols[idxOf("velocidad_mps")]) || null, heading: parseFloat(cols[idxOf("rumbo_deg")]) || null,
                      timestamp: cols[idxOf("timestamp_iso")] || toLocalISOString()
                    });
                  } else {
                    const name = cols[idxOf("nombre")] || `CSV-${r}`, catId = mapCategoryFromText(cols[idxOf("categoria")] || name);
                    const noteVal = cols[idxOf("comentarios")] || cols[idxOf("notas")] || "";
                    importedWpts.push({
                      id: `wpt_imp_${Date.now()}_${r}`, name, category: catId, color: getCategoryById(catId).color,
                      lat, lon, alt: parseFloat(cols[idxOf("alt_m")]) || null, accuracy: parseFloat(cols[idxOf("precision_m")]) || null,
                      depth: null, temp: "", notes: noteVal, comentarios: noteVal,
                      perfil_id: cols[idxOf("perfil_id")] || "", perfil: cols[idxOf("perfil")] || "",
                      etiqueta_texto: cols[idxOf("etiquetas")] || "",
                      timestamp: cols[idxOf("timestamp_iso")] || toLocalISOString()
                    });
                  }
                }
                if (trkPts.length >= 2) importedTracks.push({ name: file.name.replace(/\.[^.]+$/, ""), pts: trkPts });
              }
            }
            if (importedWpts.length === 0 && importedTracks.length === 0) { showToast("No se encontraron puntos o tracks válidos."); return; }
            if (importedWpts.length > 0) {
              state.waypoints = [...importedWpts, ...state.waypoints];
              saveState(); renderWaypointsOnMap(); renderWaypointsList(); drawDepthProfile();
            }
            let lastImportedSession = null;
            importedTracks.forEach((trk, idx) => {
              let distKm = 0;
              for (let i = 1; i < trk.pts.length; i++) distKm += calcDistanceKm(trk.pts[i - 1].lat, trk.pts[i - 1].lon, trk.pts[i].lat, trk.pts[i].lon);
              const sess = {
                id: `trk_imp_${Date.now()}_${idx}`, name: `[IMP] ${trk.name}`,
                createdAt: trk.pts[0].timestamp, endedAt: trk.pts[trk.pts.length - 1].timestamp,
                distanceKm: distKm, durationMs: 0, avgSpeedMps: 0, maxSpeedMps: 0, points: trk.pts, waypointsSnapshot: importedWpts
              };
              state.history.unshift(sess); lastImportedSession = sess;
            });
            if (importedTracks.length > 0) {
              saveHistory(); renderHistoryList();
              if (lastImportedSession) toggleHistoryOverlay(lastImportedSession);
            } else if (importedWpts.length > 0 && isLeafletAvailable && mapEngine) {
              state.followMe = false; updateCenterButtonUI();
              mapEngine.fitBounds(L.latLngBounds(importedWpts.map((w) => [w.lat, w.lon])), { padding: [45, 45], maxZoom: 16 });
              closeDrawer();
            }
            showToast(`Importados: ${importedWpts.length} puntos y ${importedTracks.length} track(s).`);
          } catch (err) { showToast("Error al leer el archivo seleccionado."); }
        };
        reader.readAsText(file);
      }

      function xmlEsc(val) { return String(val ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;"); }

      function buildExportBundle(customTrackSession = null) {
        return {
          pts: customTrackSession ? customTrackSession.points : state.activeTrack,
          wpts: customTrackSession && customTrackSession.waypointsSnapshot ? customTrackSession.waypointsSnapshot : state.waypoints,
          trackTitle: customTrackSession ? customTrackSession.name : `BioNav_Track_${formatLocalDatePart()}`
        };
      }

      function generateGPX(bundle) {
        const { pts, wpts, trackTitle } = bundle, nowIso = toLocalISOString();
        let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="BioNav GPS Marino — Aldrin Monroy Rospigliosi, Ilo - Perú" xmlns="http://www.topografix.com/GPX/1/1">\n`;
        xml += `  <metadata>\n    <name>${xmlEsc(trackTitle)}</name>\n    <author><name>Aldrin Monroy Rospigliosi, Ilo - Perú</name></author>\n    <time>${nowIso}</time>\n  </metadata>\n`;
        wpts.forEach((w) => {
          const cat = getCategoryById(w.category), descParts = [];
          const etiqStr = w.etiqueta_texto || (Array.isArray(w.etiquetas) ? w.etiquetas.join(" + ") : "");
          if (w.perfil) descParts.push(`Perfil: ${w.perfil}`);
          if (etiqStr) descParts.push(`Etiquetas: ${etiqStr}`);
          if (w.depth !== null && w.depth !== undefined && w.depth !== "") descParts.push(`Prof/Cota: ${w.depth}m`);
          if (w.temp) descParts.push(`Obs: ${w.temp}`);
          const noteText = w.comentarios ?? w.notes ?? "";
          if (noteText) descParts.push(noteText);
          xml += `  <wpt lat="${w.lat.toFixed(6)}" lon="${w.lon.toFixed(6)}">\n`;
          if (typeof w.alt === "number") xml += `    <ele>${w.alt.toFixed(2)}</ele>\n`;
          if (w.timestamp) xml += `    <time>${xmlEsc(w.timestamp)}</time>\n`;
          xml += `    <name>${xmlEsc(w.name)}</name>\n    <cmt>${xmlEsc(cat.label)}</cmt>\n`;
          if (descParts.length) xml += `    <desc>${xmlEsc(descParts.join(" | "))}</desc>\n`;
          xml += `    <sym>${xmlEsc(cat.gpxSym)}</sym>\n    <type>${xmlEsc(w.perfil || cat.label)}</type>\n  </wpt>\n`;
        });
        if (pts.length > 0) {
          xml += `  <trk>\n    <name>${xmlEsc(trackTitle)}</name>\n    <trkseg>\n`;
          pts.forEach((p) => {
            xml += `      <trkpt lat="${p.lat.toFixed(6)}" lon="${p.lon.toFixed(6)}">\n`;
            if (typeof p.alt === "number") xml += `        <ele>${p.alt.toFixed(2)}</ele>\n`;
            if (p.timestamp) xml += `        <time>${xmlEsc(p.timestamp)}</time>\n`;
            xml += `      </trkpt>\n`;
          });
          xml += `    </trkseg>\n  </trk>\n`;
        }
        return xml + `</gpx>`;
      }

      function generateGeoJSON(bundle) {
        const { pts, wpts, trackTitle } = bundle, features = [];
        wpts.forEach((w) => {
          const cat = getCategoryById(w.category);
          const etiqArr = Array.isArray(w.etiquetas) ? w.etiquetas : (w.etiqueta_texto ? String(w.etiqueta_texto).split(" + ") : []);
          const noteText = w.comentarios ?? w.notes ?? "";
          features.push({
            type: "Feature",
            geometry: { type: "Point", coordinates: [Number(w.lon.toFixed(6)), Number(w.lat.toFixed(6))] },
            properties: {
              id: w.id, tipo: "waypoint", nombre: w.name, categoria: cat.label,
              perfil_id: w.perfil_id || "", perfil: w.perfil || "",
              etiquetas: etiqArr, etiqueta_texto: w.etiqueta_texto || etiqArr.join(" + "),
              alt_m: typeof w.alt === "number" ? Number(w.alt.toFixed(2)) : null,
              profundidad_cota_m: w.depth ?? null, observacion_rapida: w.temp || "",
              precision_m: typeof w.accuracy === "number" ? Number(w.accuracy.toFixed(1)) : null,
              timestamp_local: w.timestamp || "", comentarios: noteText, notas: noteText
            }
          });
        });
        if (pts.length >= 2) {
          features.push({
            type: "Feature",
            geometry: { type: "LineString", coordinates: pts.map((p) => [Number(p.lon.toFixed(6)), Number(p.lat.toFixed(6))]) },
            properties: {
              tipo: "track", nombre: trackTitle, vertices: pts.length,
              area_cierre_m2: pts.length >= 3 ? Math.round(calcPolygonAreaM2(pts)) : 0,
              inicio_local: pts[0].timestamp, fin_local: pts[pts.length - 1].timestamp
            }
          });
        }
        return JSON.stringify({ type: "FeatureCollection", name: trackTitle, autor: "Aldrin Monroy Rospigliosi, Ilo - Perú", features }, null, 2);
      }

      function csvCell(val) { const s = String(val ?? ""); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }

      function generateCSV(bundle) {
        const { pts, wpts, trackTitle } = bundle;
        const rows = ["id,tipo,nombre,categoria,perfil_id,perfil,etiquetas,lat,lon,alt_m,precision_m,timestamp_local,velocidad_mps,rumbo_deg,comentarios,notas"];
        wpts.forEach((w) => {
          const cat = getCategoryById(w.category);
          const etiqStr = w.etiqueta_texto || (Array.isArray(w.etiquetas) ? w.etiquetas.join(" + ") : "");
          const noteText = w.comentarios ?? w.notes ?? "";
          const extra = [w.depth !== null && w.depth !== undefined && w.depth !== "" ? `Prof/Cota:${w.depth}m` : "", w.temp ? `Obs:${w.temp}` : "", noteText].filter(Boolean).join(" | ");
          rows.push([w.id, "waypoint", w.name, cat.label, w.perfil_id || "", w.perfil || "", etiqStr, w.lat.toFixed(6), w.lon.toFixed(6), typeof w.alt === "number" ? w.alt.toFixed(2) : "", typeof w.accuracy === "number" ? w.accuracy.toFixed(1) : "", w.timestamp || "", "", "", noteText, extra].map(csvCell).join(","));
        });
        pts.forEach((p, idx) => {
          rows.push([`trkpt_${idx + 1}`, "trackpoint", trackTitle, "Track", "", "", "", p.lat.toFixed(6), p.lon.toFixed(6), typeof p.alt === "number" ? p.alt.toFixed(2) : "", typeof p.accuracy === "number" ? p.accuracy.toFixed(1) : "", p.timestamp || "", typeof p.speed === "number" ? p.speed.toFixed(2) : "", typeof p.heading === "number" ? p.heading.toFixed(1) : "", "", ""].map(csvCell).join(","));
        });
        return "\uFEFF" + rows.join("\r\n");
      }

      function triggerFileDownload(filename, content, mimeType) {
        const blob = new Blob([content], { type: mimeType }), url = URL.createObjectURL(blob), a = document.createElement("a");
        a.href = url; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`Descargado: ${filename}`);
      }

      function exportSessionFormat(format, sessionObj = null) {
        const bundle = buildExportBundle(sessionObj);
        if (bundle.pts.length === 0 && bundle.wpts.length === 0) { showToast("No hay puntos ni track para exportar todavía."); return; }
        const rawBase = sessionObj ? sessionObj.name.replace(/[^\w\-]+/g, "_") : (document.getElementById("exportFilenameInput").value.trim().replace(/[^\w\-]+/g, "_") || "BioNav_Salida");
        const base = `${rawBase}_${formatLocalDatePart()}`;
        if (format === "gpx") triggerFileDownload(`${base}.gpx`, generateGPX(bundle), "application/gpx+xml;charset=utf-8");
        else if (format === "geojson") triggerFileDownload(`${base}.geojson`, generateGeoJSON(bundle), "application/geo+json;charset=utf-8");
        else if (format === "csv") triggerFileDownload(`${base}.csv`, generateCSV(bundle), "text/csv;charset=utf-8");
      }

      function getDepthProfileSeries() {
        let series = [...state.waypoints].reverse()
          .filter((pt) => pt.depth !== null && pt.depth !== "" && !Number.isNaN(Number(pt.depth)))
          .map((pt, idx) => ({
            orden: idx + 1,
            codigo: pt.name,
            lat: pt.lat,
            lon: pt.lon,
            valor_m: Number(pt.depth),
            obs: pt.temp || ""
          }));

        if (series.length > 0) {
          let cumKm = 0;
          series = series.map((item, idx) => {
            if (idx > 0) cumKm += calcDistanceKm(series[idx - 1].lat, series[idx - 1].lon, item.lat, item.lon);
            return { ...item, dist_acum_m: Number((cumKm * 1000).toFixed(1)), fuente: "Estaciones (Profundidad / Cota m)" };
          });
          return { series, modeLabel: "Estaciones (Profundidad / Cota m)" };
        }

        const trkAlts = state.activeTrack.filter((p) => typeof p.alt === "number");
        if (trkAlts.length >= 2) {
          let cumKm = 0;
          series = trkAlts.map((p, idx) => {
            if (idx > 0) cumKm += calcDistanceKm(trkAlts[idx - 1].lat, trkAlts[idx - 1].lon, p.lat, p.lon);
            return {
              orden: idx + 1,
              codigo: `#${idx + 1}`,
              lat: p.lat,
              lon: p.lon,
              valor_m: Number(p.alt),
              obs: "",
              dist_acum_m: Number((cumKm * 1000).toFixed(1)),
              fuente: "Track GPS (Altitud m)"
            };
          });
          return { series, modeLabel: "Track GPS (Altitud m)" };
        }

        return { series: [], modeLabel: "" };
      }

      function saveDepthProfilePng() {
        const canvas = document.getElementById("depthProfileCanvas");
        const { series } = getDepthProfileSeries();
        if (!canvas || series.length === 0) {
          showToast("No hay datos de perfil para guardar en PNG.");
          return;
        }
        drawDepthProfile();
        canvas.toBlob((blob) => {
          if (!blob) { showToast("No se pudo generar la imagen PNG."); return; }
          const filename = `Perfil_Playa_Profundidad_${formatLocalDatePart()}.png`;
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast(`Descargado: ${filename}`);
        }, "image/png");
      }

      function saveDepthProfileCsv() {
        const { series } = getDepthProfileSeries();
        if (series.length === 0) {
          showToast("No hay datos de perfil para guardar en CSV.");
          return;
        }
        const rows = ["orden,codigo,fuente,dist_acum_m,valor_m,lat,lon,observacion"];
        series.forEach((s) => {
          rows.push([s.orden, s.codigo, s.fuente, s.dist_acum_m, s.valor_m.toFixed(2), s.lat.toFixed(6), s.lon.toFixed(6), s.obs].map(csvCell).join(","));
        });
        const filename = `Perfil_Playa_Profundidad_${formatLocalDatePart()}.csv`;
        triggerFileDownload(filename, "\uFEFF" + rows.join("\r\n"), "text/csv;charset=utf-8");
      }

      function drawDepthProfile() {
        const canvas = document.getElementById("depthProfileCanvas"), noteEl = document.getElementById("depthProfileNote");
        if (!canvas || !noteEl) return;
        const ctx = canvas.getContext("2d"), w = canvas.width, h = canvas.height, isNight = state.theme === "night";
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = isNight ? "#0b0e11" : "#dce7e3";
        ctx.fillRect(0, 0, w, h);

        const { series, modeLabel } = getDepthProfileSeries();

        if (series.length === 0) {
          noteEl.textContent = "Marca puntos con profundidad/cota (o carga + ESTACIONES en SIM) para ver el perfil.";
          ctx.fillStyle = isNight ? "#b06200" : "#516877";
          ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
          ctx.fillText("Sin datos de profundidad / cota", w / 2, h / 2 + 4);
          return;
        }

        noteEl.textContent = `${modeLabel} · ${series.length} registro(s)`;
        const padL = 36, padR = 12, padT = 14, padB = 22, plotW = w - padL - padR, plotH = h - padT - padB;
        const vals = series.map((s) => s.valor_m), minVal = Math.min(0, ...vals), maxVal = Math.max(0, ...vals), span = Math.max(1, maxVal - minVal);
        const yOf = (v) => padT + ((maxVal - v) / span) * plotH, yZero = yOf(0);

        ctx.strokeStyle = isNight ? "rgba(255, 176, 0, 0.45)" : "rgba(2, 132, 199, 0.65)";
        ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(padL, yZero); ctx.lineTo(w - padR, yZero); ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = isNight ? "#ffb000" : "#07121a"; ctx.font = "bold 9px monospace"; ctx.textAlign = "right";
        ctx.fillText(`${maxVal.toFixed(1)}m`, padL - 4, padT + 7);
        ctx.fillText(`${minVal.toFixed(1)}m`, padL - 4, h - padB);

        const ptsXY = series.map((s, idx) => ({
          x: series.length === 1 ? padL + plotW / 2 : padL + (idx / (series.length - 1)) * plotW,
          y: yOf(s.valor_m), label: s.codigo, val: s.valor_m
        }));

        if (ptsXY.length >= 2) {
          ctx.beginPath(); ctx.moveTo(ptsXY[0].x, yZero);
          ptsXY.forEach((p) => ctx.lineTo(p.x, p.y));
          ctx.lineTo(ptsXY[ptsXY.length - 1].x, yZero); ctx.closePath();
          ctx.fillStyle = isNight ? "rgba(217, 119, 6, 0.25)" : "rgba(2, 132, 199, 0.22)";
          ctx.fill();

          ctx.beginPath();
          ptsXY.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
          ctx.strokeStyle = isNight ? "#ffb000" : "#0052cc"; ctx.lineWidth = 2.2; ctx.stroke();
        }

        ctx.textAlign = "center";
        ptsXY.forEach((p, idx) => {
          ctx.fillStyle = p.val < 0 ? "#0284c7" : "#ea580c";
          ctx.beginPath(); ctx.arc(p.x, p.y, 3.8, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.2; ctx.stroke();
          if (ptsXY.length <= 8 || idx === 0 || idx === ptsXY.length - 1 || idx % Math.ceil(ptsXY.length / 5) === 0) {
            ctx.fillStyle = isNight ? "#ffd27d" : "#07121a"; ctx.font = "bold 9px monospace";
            ctx.fillText(p.label.slice(0, 7), p.x, h - 6);
          }
        });
      }

      function updateTopTelemetryUI() {
        const led = document.getElementById("gpsLed"), statusShortEl = document.getElementById("gpsStatusShort");
        const accEl = document.getElementById("accReadout"), statusWrap = document.getElementById("signalStatusWrap");
        const cogEl = document.getElementById("cogReadout"), spdEl = document.getElementById("speedReadout"), coordEl = document.getElementById("coordReadout");

        led.className = "brand-led"; statusWrap.className = "signal-text-wrap";
        if (state.gpsMode === "real") { led.classList.add("live"); statusShortEl.textContent = "OK"; }
        else if (state.gpsMode === "sim") { led.classList.add("sim"); statusShortEl.textContent = "SIM"; }
        else if (state.gpsMode === "blocked") { led.classList.add("err"); statusShortEl.textContent = "BLOQUEADO"; statusWrap.classList.add("acc-poor"); }
        else if (state.gpsMode === "error") { led.classList.add("err"); statusShortEl.textContent = "SIN SEÑAL"; statusWrap.classList.add("acc-poor"); }
        else statusShortEl.textContent = "BUSCANDO";

        const pos = state.currentPos, bars = [1, 2, 3, 4].map((i) => document.getElementById(`sigBar${i}`));
        if (pos) {
          const acc = pos.accuracy;
          if (acc !== null) {
            accEl.textContent = ` ±${acc.toFixed(1)}m`;
            if (acc <= 8) { statusWrap.classList.add("acc-good"); bars.forEach((b) => b.setAttribute("opacity", "1")); }
            else if (acc <= 25) { statusWrap.classList.add("acc-fair"); bars.forEach((b, idx) => b.setAttribute("opacity", idx < 3 ? "1" : "0.25")); }
            else { statusWrap.classList.add("acc-poor"); bars.forEach((b, idx) => b.setAttribute("opacity", idx < 1 ? "1" : "0.25")); }
          } else accEl.textContent = "";

          cogEl.textContent = pos.heading !== null && !Number.isNaN(pos.heading)
            ? `${String(Math.round(pos.heading)).padStart(3, "0")}° ${getCompassCardinal(Math.round(pos.heading))}`
            : "---° ---";
          spdEl.textContent = formatSpeed(pos.speed || 0);
          coordEl.value = formatCoords(pos.lat, pos.lon);
        } else {
          bars.forEach((b) => b.setAttribute("opacity", "0.25"));
          accEl.textContent = ""; cogEl.textContent = "---° ---"; spdEl.textContent = formatSpeed(0);
          coordEl.value = state.gpsMode === "blocked" || state.gpsMode === "error" ? "GPS no disponible — cambia a SIMULACIÓN" : "Esperando fijación GPS...";
        }
      }

      function updateClocks() {
        const now = new Date(), pad = (n) => String(n).padStart(2, "0");
        document.getElementById("clockMainReadout").textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} · ${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}Z`;
        document.getElementById("clockSubReadout").textContent = `${pad(now.getUTCDate())}/${pad(now.getUTCMonth() + 1)} UTC`;
      }

      function updateTrackHUD() {
        const dot = document.getElementById("recDot"), lbl = document.getElementById("trackStatusLabel");
        const quickBtns = document.getElementById("tripQuickBtns"), pauseBtn = document.getElementById("btnHudPauseResume");
        const mainBtn = document.getElementById("btnTrackMain"), mainLbl = document.getElementById("trackBtnLabel");

        dot.className = "rec-dot"; mainBtn.classList.remove("btn-track-rec", "btn-track-pause");
        if (state.trackStatus === "recording") {
          dot.classList.add("recording"); lbl.textContent = "GRABANDO TRACK"; quickBtns.style.display = "flex";
          pauseBtn.textContent = "PAUSAR"; mainBtn.classList.add("btn-track-rec"); mainLbl.textContent = "PAUSAR TRACK";
        } else if (state.trackStatus === "paused") {
          dot.classList.add("paused"); lbl.textContent = "TRACK EN PAUSA"; quickBtns.style.display = "flex";
          pauseBtn.textContent = "REANUDAR"; mainBtn.classList.add("btn-track-pause"); mainLbl.textContent = "REANUDAR";
        } else {
          lbl.textContent = state.activeTrack.length > 0 ? "TRACK DETENIDO" : "TRACK LISTO";
          quickBtns.style.display = state.activeTrack.length > 0 ? "flex" : "none";
          mainLbl.textContent = "INICIAR TRACK";
        }

        const mn = state.trackDistanceKm / 1.852;
        document.getElementById("hudDist").textContent = `${state.trackDistanceKm.toFixed(2)} km (${mn.toFixed(2)} mn)`;
        let liveDuration = state.trackDurationMs;
        if (state.trackStatus === "recording" && state.lastTrackTickMs) liveDuration += (Date.now() - state.lastTrackTickMs);
        document.getElementById("hudDuration").textContent = formatDuration(liveDuration);

        const avgMps = liveDuration > 0 ? (state.trackDistanceKm * 1000) / (liveDuration / 1000) : 0;
        const unitDiv = state.speedUnit === "kmh" ? 3.6 : 1.943844, unitTxt = state.speedUnit === "kmh" ? "km/h" : "kn";
        document.getElementById("hudSpeeds").textContent = `${(avgMps * unitDiv).toFixed(1)} / ${(state.trackMaxSpeedMps * unitDiv).toFixed(1)} ${unitTxt}`;
        document.getElementById("hudVertices").textContent = `${state.activeTrack.length} pts`;

        const areaHtml = state.activeTrack.length >= 3 ? `<br/>Área de polígono (cierre): <b>${formatArea(calcPolygonAreaM2(state.activeTrack))}</b>` : "";
        document.getElementById("trackDrawerStats").innerHTML = `Estado: <b>${lbl.textContent}</b><br/>Distancia: <b>${state.trackDistanceKm.toFixed(3)} km</b> (${mn.toFixed(2)} mn)<br/>Duración activa: <b>${formatDuration(liveDuration)}</b><br/>Vértices: <b>${state.activeTrack.length}</b>${areaHtml}`;

        const recentEl = document.getElementById("recentVerticesList");
        recentEl.innerHTML = state.activeTrack.length === 0
          ? "Aún no hay vértices grabados."
          : state.activeTrack.slice(-5).reverse().map((p, idx) => `#${state.activeTrack.length - idx} · ${formatCoords(p.lat, p.lon)} · ${formatLocalClockHMS(p.timestamp)}`).join("<br/>");
        drawDepthProfile();
      }

      function renderWaypointsList() {
        document.getElementById("wptCountBadge").textContent = state.waypoints.length;
        const container = document.getElementById("wptListContainer");
        const q = document.getElementById("wptSearchInput").value.trim().toLowerCase(), catFilter = document.getElementById("wptCatFilter").value;
        const filtered = state.waypoints.filter((w) => {
          const etiqStr = w.etiqueta_texto || (Array.isArray(w.etiquetas) ? w.etiquetas.join(" + ") : "");
          const noteStr = w.comentarios ?? w.notes ?? "";
          return (catFilter === "ALL" || w.category === catFilter) && (
            !q ||
            w.name.toLowerCase().includes(q) ||
            (w.perfil && w.perfil.toLowerCase().includes(q)) ||
            (etiqStr && etiqStr.toLowerCase().includes(q)) ||
            (noteStr && noteStr.toLowerCase().includes(q)) ||
            (w.temp && w.temp.toLowerCase().includes(q))
          );
        });
        if (filtered.length === 0) {
          container.innerHTML = `<div class="item-card"><div class="item-meta">No hay waypoints que coincidan. Usa <b>MARCAR PUNTO</b>, toca el mapa o <b>IMPORTAR</b>.</div></div>`;
          return;
        }
        container.innerHTML = "";
        filtered.forEach((w) => {
          const cat = getCategoryById(w.category), card = document.createElement("div");
          card.className = "item-card";
          const navDistHtml = state.currentPos ? (() => {
            const dKm = calcDistanceKm(state.currentPos.lat, state.currentPos.lon, w.lat, w.lon);
            const brg = calcBearingDeg(state.currentPos.lat, state.currentPos.lon, w.lat, w.lon);
            return `<span> · <b>${formatDistanceShort(dKm)}</b> (${Math.round(brg)}° ${getCompassCardinal(brg)})</span>`;
          })() : "";
          const metaBits = [];
          const etiqStr = w.etiqueta_texto || (Array.isArray(w.etiquetas) ? w.etiquetas.join(" + ") : "");
          if (w.perfil) metaBits.push(`Perfil: ${escapeHtml(w.perfil)}`);
          if (etiqStr) metaBits.push(`Etiquetas: ${escapeHtml(etiqStr)}`);
          if (w.depth !== null && w.depth !== undefined && w.depth !== "") metaBits.push(`Prof/Cota: ${w.depth} m`);
          if (w.temp) metaBits.push(escapeHtml(w.temp));
          const noteText = w.comentarios ?? w.notes ?? "";
          card.innerHTML = `<div class="item-card-top"><div><strong style="font-size:0.95rem;">${escapeHtml(w.name)}</strong>${navDistHtml}</div><span class="cat-tag" style="background:${w.color || cat.color};">${cat.iconChar} ${cat.prefix}</span></div>
            <div class="item-coords">${escapeHtml(formatCoords(w.lat, w.lon))}</div>
            <div class="item-meta"><div>${escapeHtml(cat.label)}</div>${metaBits.length ? `<div><b>${metaBits.join(" · ")}</b></div>` : ""}${noteText ? `<div>${escapeHtml(noteText)}</div>` : ""}</div>
            <div class="item-actions"><button class="mini-action-btn ok" type="button" data-act="goto">IR (GoTo)</button><button class="mini-action-btn" type="button" data-act="center">CENTRAR</button><button class="mini-action-btn" type="button" data-act="edit">EDITAR</button><button class="mini-action-btn danger" type="button" data-act="del">BORRAR</button></div>`;
          card.querySelector('[data-act="goto"]').addEventListener("click", () => startGotoWaypoint(w.id));
          card.querySelector('[data-act="center"]').addEventListener("click", () => centerOnWaypoint(w.id));
          card.querySelector('[data-act="edit"]').addEventListener("click", () => openWaypointModal(w.id));
          card.querySelector('[data-act="del"]').addEventListener("click", () => deleteWaypoint(w.id));
          container.appendChild(card);
        });
      }

      function renderHistoryList() {
        const container = document.getElementById("historyListContainer");
        if (state.history.length === 0) {
          container.innerHTML = `<div class="item-card"><div class="item-meta">Aún no hay salidas guardadas. Inicia un track y pulsa <b>DETENER Y GUARDAR</b> o importa GPX/GeoJSON/CSV.</div></div>`;
          return;
        }
        container.innerHTML = "";
        state.history.forEach((sess) => {
          const card = document.createElement("div"); card.className = "item-card";
          const mn = sess.distanceKm / 1.852, isLoaded = state.loadedHistoryOverlayId === sess.id;
          const areaLine = sess.points.length >= 3 ? ` · Área: <b>${formatArea(calcPolygonAreaM2(sess.points))}</b>` : "";
          card.innerHTML = `<div class="item-card-top"><strong>${escapeHtml(sess.name)}</strong><span class="item-coords">${sess.points.length} pts</span></div>
            <div class="item-meta">Fecha local: ${formatLocalHM(sess.createdAt)}<br/>Dist: <b>${sess.distanceKm.toFixed(2)} km</b> (${mn.toFixed(2)} mn) · Dur: <b>${formatDuration(sess.durationMs)}</b>${areaLine}</div>
            <div class="item-actions"><button class="mini-action-btn ${isLoaded ? "warn" : "ok"}" type="button" data-act="view">${isLoaded ? "OCULTAR" : "VER EN MAPA"}</button><button class="mini-action-btn" type="button" data-act="gpx">GPX</button><button class="mini-action-btn" type="button" data-act="geojson">GeoJSON</button><button class="mini-action-btn" type="button" data-act="csv">CSV</button><button class="mini-action-btn danger" type="button" data-act="del">✕</button></div>`;
          card.querySelector('[data-act="view"]').addEventListener("click", () => toggleHistoryOverlay(sess));
          card.querySelector('[data-act="gpx"]').addEventListener("click", () => exportSessionFormat("gpx", sess));
          card.querySelector('[data-act="geojson"]').addEventListener("click", () => exportSessionFormat("geojson", sess));
          card.querySelector('[data-act="csv"]').addEventListener("click", () => exportSessionFormat("csv", sess));
          card.querySelector('[data-act="del"]').addEventListener("click", () => {
            if (!confirm(`¿Eliminar "${sess.name}" del historial?`)) return;
            if (state.loadedHistoryOverlayId === sess.id && historyOverlayPolyline) { historyOverlayPolyline.setLatLngs([]); state.loadedHistoryOverlayId = null; }
            state.history = state.history.filter((h) => h.id !== sess.id);
            saveHistory(); renderHistoryList();
          });
          container.appendChild(card);
        });
      }

      function toggleHistoryOverlay(sess) {
        if (state.loadedHistoryOverlayId === sess.id) {
          state.loadedHistoryOverlayId = null;
          if (historyOverlayPolyline) historyOverlayPolyline.setLatLngs([]);
          renderHistoryList(); return;
        }
        state.loadedHistoryOverlayId = sess.id;
        if (isLeafletAvailable && mapEngine && historyOverlayPolyline) {
          const latlngs = sess.points.map((p) => [p.lat, p.lon]);
          historyOverlayPolyline.setLatLngs(latlngs);
          state.followMe = false; updateCenterButtonUI();
          if (latlngs.length > 0) mapEngine.fitBounds(historyOverlayPolyline.getBounds(), { padding: [40, 40] });
        }
        renderHistoryList(); closeDrawer(); showToast(`Mostrando track histórico: ${sess.name}`);
      }

      function registerPWAWorker() {
        if ("serviceWorker" in navigator && window.isSecureContext) {
          navigator.serviceWorker.register("./sw.js").catch(() => {});
        }
      }

      function applyTheme(theme) {
        state.theme = theme; document.documentElement.setAttribute("data-theme", theme);
        document.getElementById("themeBtnText").textContent = theme === "night" ? "☾ NOCHE" : "☀ DÍA";
        if (offlineGridLayer) offlineGridLayer.redraw();
        if (fallbackCanvas) drawFallbackCanvas();
        drawDepthProfile();
        saveState();
      }

      function updateCenterButtonUI() {
        document.getElementById("btnCenterMe").classList.toggle("btn-center-on", state.followMe);
        document.getElementById("centerBtnLabel").textContent = state.followMe ? "CENTRAR ON" : "CENTRAR";
      }

      function toggleTapMarkMode(forceVal = null) {
        state.tapMarkMode = forceVal !== null ? forceVal : !state.tapMarkMode;
        document.getElementById("btnTapMarkMode").classList.toggle("active", state.tapMarkMode);
        document.getElementById("tapModeHint").classList.toggle("visible", state.tapMarkMode);
        document.getElementById("map").style.cursor = state.tapMarkMode ? "crosshair" : "";
      }

      function openDrawer(tabName = null) {
        document.getElementById("gpsDrawer").classList.add("open");
        if (tabName) switchDrawerTab(tabName);
        drawDepthProfile();
      }
      function closeDrawer() { document.getElementById("gpsDrawer").classList.remove("open"); }
      function switchDrawerTab(tabName) {
        document.querySelectorAll(".drawer-tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
        document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === `pane-${tabName}`));
        if (tabName === "track") drawDepthProfile();
      }

      function openModal(id) { document.getElementById(id).classList.add("open"); }
      window.closeModal = function (id) { document.getElementById(id).classList.remove("open"); };

      let toastTimer = null;
      function showToast(msg) {
        const el = document.getElementById("toast"); el.textContent = msg; el.classList.add("show");
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
      }

      function populateCategorySelects() {
        const filterSel = document.getElementById("wptCatFilter");
        if (filterSel) {
          filterSel.innerHTML = '<option value="ALL">Todas las categorías</option>';
          getAllKnownCategories().forEach((c) => {
            const o2 = document.createElement("option");
            o2.value = c.id;
            o2.textContent = c.label;
            filterSel.appendChild(o2);
          });
        }
        populateCategoriesForProfile(activeProfileKey);
      }

      function bindEvents() {
        document.getElementById("btnThemeToggle").addEventListener("click", () => applyTheme(state.theme === "day" ? "night" : "day"));
        document.getElementById("btnModeReal").addEventListener("click", () => { if (state.simActive) stopSimulation(true); else startRealGPS(); });
        document.getElementById("btnModeSim").addEventListener("click", () => { if (!state.simActive) startSimulation(); });
        document.getElementById("btnWarningUseSim").addEventListener("click", startSimulation);
        document.getElementById("btnWarningDismiss").addEventListener("click", () => { state.httpsWarningDismissed = true; hideHttpsWarning(); });

        document.getElementById("btnSimSpeed").addEventListener("click", () => {
          const speeds = [1, 3, 5]; state.simSpeedMult = speeds[(speeds.indexOf(state.simSpeedMult) + 1) % speeds.length];
          document.getElementById("btnSimSpeed").textContent = `${state.simSpeedMult}X`;
        });

        document.getElementById("btnSimSeed").addEventListener("click", () => {
          let added = 0;
          SIM_SAMPLE_WPTS.forEach((s) => {
            if (!state.waypoints.some((w) => w.name === s.name)) {
              state.waypoints.push({
                id: `wpt_sim_${s.name}_${Date.now()}`, name: s.name, category: s.category, color: getCategoryById(s.category).color,
                perfil_id: s.perfil_id || "costero", perfil: s.perfil || "Costero",
                etiquetas: s.etiquetas || [], etiqueta_texto: (s.etiquetas || []).join(" + "),
                lat: s.lat, lon: s.lon, alt: 0, accuracy: 3.0, depth: s.depth, temp: s.temp, notes: s.notes, comentarios: s.notes, timestamp: toLocalISOString()
              });
              added++;
            }
          });
          saveState(); renderWaypointsOnMap(); renderWaypointsList(); drawDepthProfile();
          showToast(added > 0 ? `${added} estaciones en Bahía de Ilo y Punta Coles cargadas.` : "Las estaciones de muestra ya están en el mapa.");
        });

        document.getElementById("btnDrawerToggle").addEventListener("click", () => {
          const drawer = document.getElementById("gpsDrawer");
          if (drawer.classList.contains("open")) closeDrawer(); else openDrawer();
        });
        document.getElementById("btnCloseDrawer").addEventListener("click", closeDrawer);

        const importInput = document.getElementById("importFileInput");
        document.getElementById("btnImportData").addEventListener("click", () => importInput.click());
        importInput.addEventListener("change", (e) => {
          if (e.target.files && e.target.files[0]) { handleImportFile(e.target.files[0]); importInput.value = ""; }
        });

        document.querySelectorAll(".drawer-tab").forEach((tab) => tab.addEventListener("click", () => switchDrawerTab(tab.dataset.tab)));

        document.getElementById("btnSpeedUnit").addEventListener("click", () => {
          state.speedUnit = state.speedUnit === "kn" ? "kmh" : "kn";
          document.getElementById("speedUnitBadge").textContent = state.speedUnit === "kn" ? "KN ⇄" : "KM/H ⇄";
          updateTopTelemetryUI(); updateTrackHUD(); saveState();
        });

        const fmtSel = document.getElementById("coordFormatSelect");
        fmtSel.value = state.coordFormat;
        fmtSel.addEventListener("change", () => { state.coordFormat = fmtSel.value; updateTopTelemetryUI(); renderWaypointsList(); saveState(); });

        const copyBtn = document.getElementById("btnCopyCoords"), coordInputEl = document.getElementById("coordReadout");
        copyBtn.addEventListener("click", () => {
          const txt = coordInputEl.value.trim();
          if (!state.currentPos || !txt || txt.startsWith("Esperando") || txt.startsWith("GPS no disponible")) { showToast("Sin coordenadas disponibles aún."); return; }
          copyTextRobust(txt, (v) => {
            copyBtn.textContent = "COPIADO"; copyBtn.classList.add("copied"); showToast(`Copiado: ${v}`);
            setTimeout(() => { copyBtn.textContent = "COPIAR"; copyBtn.classList.remove("copied"); }, 1500);
          }, () => { coordInputEl.focus(); coordInputEl.select(); coordInputEl.setSelectionRange(0, txt.length); showToast("Texto seleccionado: mantén pulsado y toca Copiar."); });
        });

        document.getElementById("btnToggleTripDetails").addEventListener("click", () => {
          const wrap = document.getElementById("tripMetricsWrap");
          wrap.style.display = wrap.style.display === "none" ? "block" : "none";
        });
        document.getElementById("btnHudPauseResume").addEventListener("click", () => { if (state.trackStatus === "recording") pauseTrack(); else startOrResumeTrack(); });
        document.getElementById("btnHudStopSave").addEventListener("click", stopAndSaveTrack);
        document.getElementById("btnHudClear").addEventListener("click", () => clearActiveTrack(true));
        document.getElementById("btnDrawerStart").addEventListener("click", startOrResumeTrack);
        document.getElementById("btnDrawerPause").addEventListener("click", pauseTrack);
        document.getElementById("btnDrawerSave").addEventListener("click", stopAndSaveTrack);
        document.getElementById("btnDrawerClear").addEventListener("click", () => clearActiveTrack(true));
        document.getElementById("btnSaveProfilePng").addEventListener("click", saveDepthProfilePng);
        document.getElementById("btnSaveProfileCsv").addEventListener("click", saveDepthProfileCsv);

        document.getElementById("btnZoomIn").addEventListener("click", () => {
          if (isLeafletAvailable && mapEngine) mapEngine.zoomIn();
          else if (fallbackCanvas) { fallbackView.zoom = Math.min(19, fallbackView.zoom + 1); drawFallbackCanvas(); }
        });
        document.getElementById("btnZoomOut").addEventListener("click", () => {
          if (isLeafletAvailable && mapEngine) mapEngine.zoomOut();
          else if (fallbackCanvas) { fallbackView.zoom = Math.max(3, fallbackView.zoom - 1); drawFallbackCanvas(); }
        });
        document.getElementById("btnTapMarkMode").addEventListener("click", () => toggleTapMarkMode());
        document.getElementById("btnCancelTapMode").addEventListener("click", () => toggleTapMarkMode(false));

        document.getElementById("btnMeasureReset").addEventListener("click", () => {
          const pts = [...state.activeTrack.map((p) => [p.lat, p.lon]), ...state.waypoints.map((w) => [w.lat, w.lon])];
          if (state.currentPos) pts.push([state.currentPos.lat, state.currentPos.lon]);
          if (pts.length === 0) return;
          state.followMe = false; updateCenterButtonUI();
          if (isLeafletAvailable && mapEngine) mapEngine.fitBounds(L.latLngBounds(pts), { padding: [45, 45], maxZoom: 16 });
          else if (fallbackCanvas) { fallbackView.lat = pts[0][0]; fallbackView.lon = pts[0][1]; drawFallbackCanvas(); }
        });

        document.getElementById("btnCancelGoto").addEventListener("click", cancelGoto);
        document.getElementById("btnMarkWpt").addEventListener("click", () => openWaypointModal(null, null));
        document.getElementById("btnTrackMain").addEventListener("click", () => { if (state.trackStatus === "recording") pauseTrack(); else startOrResumeTrack(); });
        document.getElementById("btnCenterMe").addEventListener("click", () => {
          state.followMe = true; updateCenterButtonUI();
          if (state.currentPos) updatePositionOnMap(state.currentPos); else showToast("Centrado automático activado (esperando señal GPS).");
        });

        document.getElementById("btnLayers").addEventListener("click", () => openModal("modalLayers"));
        document.querySelectorAll(".layer-option").forEach((btn) => btn.addEventListener("click", () => { setBaseLayer(btn.dataset.layer, true); closeModal("modalLayers"); }));

        document.getElementById("btnExport").addEventListener("click", () => {
          const mn = (state.trackDistanceKm / 1.852).toFixed(2);
          document.getElementById("exportSummaryText").textContent = `${state.waypoints.length} waypoints · Track actual: ${state.activeTrack.length} vértices (${state.trackDistanceKm.toFixed(2)} km / ${mn} mn)`;
          openModal("modalExport");
        });

        document.getElementById("btnDlGpx").addEventListener("click", () => exportSessionFormat("gpx"));
        document.getElementById("btnDlGeojson").addEventListener("click", () => exportSessionFormat("geojson"));
        document.getElementById("btnDlCsv").addEventListener("click", () => exportSessionFormat("csv"));

        const wptNameInput = document.getElementById("wptNameInput");
        wptNameInput.addEventListener("input", () => {
          wptNameInput.dataset.userEdited = wptNameInput.value.trim() === "" ? "false" : "true";
        });

        document.getElementById("wptProfileSelect").addEventListener("change", (e) => {
          selectedProfileChips.clear();
          syncProfileSelector(e.target.value);
          const catObj = populateCategoriesForProfile(e.target.value);
          refreshAutoWaypointCodeIfNeeded(catObj ? catObj.label : "");
        });

        document.getElementById("btnClearProfileChips").addEventListener("click", () => {
          selectedProfileChips.clear();
          renderProfileChipsUI();
          refreshAutoWaypointCodeIfNeeded();
        });

        document.getElementById("wptCatSelect").addEventListener("change", (e) => {
          const catObj = getCategoryById(e.target.value);
          selectedSwatchColor = catObj.color;
          renderSwatches();
          refreshAutoWaypointCodeIfNeeded(catObj.label);
        });

        document.querySelectorAll("#quickObsChips .chip-btn").forEach((chip) => {
          chip.addEventListener("click", () => {
            const input = document.getElementById("wptTempInput");
            input.value = input.value ? `${input.value} · ${chip.dataset.chip}` : chip.dataset.chip;
          });
        });

        document.getElementById("wptForm").addEventListener("submit", saveWaypointFromModal);
        document.getElementById("wptSearchInput").addEventListener("input", renderWaypointsList);
        document.getElementById("wptCatFilter").addEventListener("change", renderWaypointsList);
        document.addEventListener("visibilitychange", syncWakeLock);

        window.addEventListener("keydown", (e) => {
          if (e.key === "Escape") {
            closeModal("modalWaypoint"); closeModal("modalLayers"); closeModal("modalExport"); closeDrawer();
            if (state.tapMarkMode) toggleTapMarkMode(false);
          }
        });
      }

      function init() {
        registerPWAWorker();
        loadPersistedData();
        populateCategorySelects();
        syncProfileSelector(activeProfileKey);
        applyTheme(state.theme);
        document.getElementById("speedUnitBadge").textContent = state.speedUnit === "kn" ? "KN ⇄" : "KM/H ⇄";
        initMap(); bindEvents();
        updateCenterButtonUI(); updateTopTelemetryUI(); updateTrackHUD();
        renderWaypointsList(); renderHistoryList(); updateGotoNavigationUI(); drawDepthProfile();
        updateClocks();
        setInterval(() => { updateClocks(); if (state.trackStatus === "recording") updateTrackHUD(); }, 1000);
        startRealGPS();
      }

      document.addEventListener("DOMContentLoaded", init);
    })();
  </script>
</body>
</html>
