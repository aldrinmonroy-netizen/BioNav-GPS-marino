(function (global) {
  "use strict";

  const STORAGE_KEY_PERFIL = "bionav_gps_v1_perfil_muestreo";

  const PERFILES_MUESTREO = {
    costero: {
      label: "Costero",
      chips: [
        "Intermareal arenoso",
        "Intermareal rocoso",
        "Línea de marea",
        "Berma / playa",
        "Basura plástica"
      ]
    },
    marino_pesca: {
      label: "Marino / Pesca",
      chips: [
        "Zona de pesca / Cala",
        "Zona de bajeríos",
        "Fondeo",
        "Deriva",
        "CTD / TSM"
      ]
    },
    evaluaciones: {
      label: "Evaluaciones / Monitoreos",
      chips: [
        "Cuadrante / Transecto",
        "Banco natural",
        "Submareal somero",
        "Fondo duro",
        "Fondo arenoso"
      ]
    },
    cuenca: {
      label: "Cuenca / Fauna",
      chips: [
        "Desembocadura",
        "Ribera / cauce",
        "Avistamiento fauna",
        "Humedal / estuario"
      ]
    },
    general: {
      label: "General",
      chips: [
        "Punto de control",
        "Observación",
        "Acceso",
        "Muestra"
      ]
    }
  };

  function safeGetLocalStorage(key) {
    try {
      return global.localStorage ? global.localStorage.getItem(key) : null;
    } catch (err) {
      return null;
    }
  }

  function safeSetLocalStorage(key, value) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(key, value);
      }
      return true;
    } catch (err) {
      return false;
    }
  }

  function obtenerPerfilGuardado() {
    const saved = safeGetLocalStorage(STORAGE_KEY_PERFIL);
    if (saved && Object.prototype.hasOwnProperty.call(PERFILES_MUESTREO, saved)) {
      return saved;
    }
    return "costero";
  }

  function guardarPerfilActivo(perfilKey) {
    const key = Object.prototype.hasOwnProperty.call(PERFILES_MUESTREO, perfilKey)
      ? perfilKey
      : "costero";
    safeSetLocalStorage(STORAGE_KEY_PERFIL, key);
    return key;
  }

  function enriquecerPuntoConMuestreo(punto, opciones = {}) {
    const perfilKey = Object.prototype.hasOwnProperty.call(PERFILES_MUESTREO, opciones.perfilKey)
      ? opciones.perfilKey
      : obtenerPerfilGuardado();
    const perfilObj = PERFILES_MUESTREO[perfilKey] || PERFILES_MUESTREO.costero;
    const chipsValidos = new Set(perfilObj.chips);

    const etiquetasLimpias = Array.isArray(opciones.etiquetas)
      ? Array.from(
          new Set(
            opciones.etiquetas
              .map((et) => String(et || "").trim())
              .filter((et) => et.length > 0 && chipsValidos.has(et))
          )
        )
      : [];

    const comentariosTexto = String(
      opciones.comentarios !== undefined ? opciones.comentarios : (punto.comentarios ?? punto.notes ?? "")
    ).trim();

    return {
      ...punto,
      perfil_id: perfilKey,
      perfil: perfilObj.label,
      etiquetas: etiquetasLimpias,
      etiqueta_texto: etiquetasLimpias.join(" + "),
      comentarios: comentariosTexto,
      notes: comentariosTexto
    };
  }

  global.PERFILES_MUESTREO = PERFILES_MUESTREO;
  global.obtenerPerfilGuardado = obtenerPerfilGuardado;
  global.guardarPerfilActivo = guardarPerfilActivo;
  global.enriquecerPuntoConMuestreo = enriquecerPuntoConMuestreo;
})(typeof window !== "undefined" ? window : this);
