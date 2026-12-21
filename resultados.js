(function () {
  "use strict";

  function isAbandoned(match) {
    if (match?.assignedByTime === true) return true;
    const reason = String(match?.endgameReason || "").toLowerCase();
    return /^(abandon(?:ed|ment)?|resign(?:ed|ation)?|timeout|time_out)(?:$|[_ -])/.test(reason);
  }

  function suffix(match) {
    if (isAbandoned(match)) return "(ab.)";
    return match?.overtimePlayed === true ? "(pr.)" : "";
  }

  function hasResultInfo(match) {
    return isAbandoned(match) || typeof match?.overtimePlayed === "boolean";
  }

  function friendlyError(error) {
    const text = typeof error === "string" ? error : [
      error?.name, error?.code, error?.message, error?.error
    ].filter(Boolean).join(" ");
    const messages = [
      "BGA no respondió a tiempo", "Error del servicio de BGA",
      "BGA ha limitado temporalmente las consultas", "Error de conexión con BGA",
      "BGA devolvió una respuesta inesperada", "Falta configurar el acceso a BGA",
      "La cuenta de BGA no coincide con la configurada", "BGA rechazó el token de autenticación",
      "No se pudo iniciar sesión en BGA", "Error de autenticación con BGA",
      "No se pudo actualizar desde BGA"
    ];
    if (messages.includes(text)) return text;
    if (/timeout|timed? out|tiempo de espera|tiempo.maximo|aborterror/i.test(text)) {
      return "BGA no respondió a tiempo";
    }
    // Un HTTP 500 durante el login sigue siendo un fallo del servicio.
    if (/(?:http[_ :()-]*|respuesta no json \()5\d\d\b/i.test(text)) {
      return "Error del servicio de BGA";
    }
    if (/(?:http[_ :()-]*|respuesta no json \()429\b|too many requests/i.test(text)) {
      return "BGA ha limitado temporalmente las consultas";
    }
    if (/network|failed to fetch|fetch failed|networkerror|conexi[oó]n|econn|enotfound/i.test(text)) {
      return "Error de conexión con BGA";
    }
    if (/no[_ ]json|respuesta no json|json invalido|json inválido/i.test(text)) {
      return "BGA devolvió una respuesta inesperada";
    }
    if (/credenciales_no_configuradas/i.test(text)) return "Falta configurar el acceso a BGA";
    if (/cuenta_no_coincide/i.test(text)) return "La cuenta de BGA no coincide con la configurada";
    if (/806|csrf|rechaza(?:do)? (?:el token|la sesion)|rechazado la sesión/i.test(text)) {
      return "BGA rechazó el token de autenticación";
    }
    if (/login_no_confirmado|credenciales incorrectas|contrase[nñ]a incorrecta/i.test(text)) {
      return "No se pudo iniciar sesión en BGA";
    }
    if (/sesion|sesi[oó]n|session|cookie|token|login|autent|identif|http[_ :()-]*(?:401|403)\b/i.test(text)) {
      return "Error de autenticación con BGA";
    }
    // El Worker también usa HTTP 500 para devolver errores de autenticación.
    // Su estado HTTP solo se interpreta después del motivo concreto de BGA.
    const httpStatus = Number(error?.httpStatus);
    if (httpStatus >= 500 && httpStatus < 600) return "Error del servicio de BGA";
    if (httpStatus === 429) return "BGA ha limitado temporalmente las consultas";
    if (httpStatus === 401 || httpStatus === 403) return "Error de autenticación con BGA";
    return "No se pudo actualizar desde BGA";
  }

  window.CampeonesResultados = Object.freeze({suffix, hasResultInfo, friendlyError});
})();
