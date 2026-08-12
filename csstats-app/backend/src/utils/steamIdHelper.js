/**
 * Determina qué tipo de identificador metió el usuario y extrae el valor limpio.
 * Soporta: SteamID64 (17 dígitos), vanity URL (nombre), o link completo.
 */
export function parseSteamInput(rawInput) {
  const input = rawInput.trim()

  // Caso 1: link completo tipo steamcommunity.com/profiles/7656119... o /id/nombre
  const profileMatch = input.match(/steamcommunity\.com\/profiles\/(\d{17})/)
  if (profileMatch) {
    return { type: 'steamid64', value: profileMatch[1] }
  }

  const vanityMatch = input.match(/steamcommunity\.com\/id\/([^/]+)/)
  if (vanityMatch) {
    return { type: 'vanity', value: vanityMatch[1] }
  }

  // Caso 2: SteamID64 directo (17 dígitos, siempre empieza en 7656119...)
  if (/^\d{17}$/.test(input)) {
    return { type: 'steamid64', value: input }
  }

  // Caso 3: cualquier otra cosa se asume vanity URL (nombre de usuario)
  return { type: 'vanity', value: input }
}