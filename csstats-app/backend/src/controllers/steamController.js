import { parseSteamInput } from '../utils/steamIdHelper.js'
import {
  resolveVanityUrl,
  getPlayerSummaries,
  getUserStatsForGame,
  getLeetifyProfile
} from '../services/steamService.js'

function isStatsUnavailableError(error) {
  const status = error.response?.status
  const detail = JSON.stringify(error.response?.data || '').toLowerCase()

  return status === 400 || (
    status === 403 &&
    (detail.includes('private') || detail.includes('not available') || detail.includes('access'))
  )
}

export async function getPlayerData(req, res) {
  try {
    const { input } = req.params
    const parsed = parseSteamInput(input)

    let steamid = parsed.value

    if (parsed.type === 'vanity') {
      const resolved = await resolveVanityUrl(parsed.value)
      if (resolved.success !== 1) {
        return res.status(404).json({ error: 'No se encontró ningún usuario con ese nombre.' })
      }
      steamid = resolved.steamid
    }

    const summary = await getPlayerSummaries(steamid)
    if (!summary) {
      return res.status(404).json({ error: 'Perfil de Steam no encontrado.' })
    }

    const [statsResult, leetifyResult] = await Promise.allSettled([
      getUserStatsForGame(steamid),
      getLeetifyProfile(steamid)
    ])
    const leetify = leetifyResult.status === 'fulfilled' ? leetifyResult.value : null

    if (statsResult.status === 'rejected') {
      const err = statsResult.reason
      if (!isStatsUnavailableError(err)) {
        console.error('Error al consultar estadisticas de CS2:', err.response?.status, err.response?.data || err.message)
        return res.status(502).json({
          error: 'Steam no pudo devolver las estadisticas de CS2. Intenta de nuevo en unos minutos.'
        })
      }

      // Perfil privado o sin stats públicas de CS2
      return res.status(200).json({
        player: summary,
        stats: null,
        leetify,
        warning: 'Este perfil tiene sus estadísticas privadas o no tiene CS2.'
      })
    }

    res.status(200).json({ player: summary, stats: statsResult.value, leetify })
  } catch (error) {
    console.error('Error en getPlayerData:', error.message)
    console.error('Detalle de Steam:', error.response?.data)
    console.error('URL llamada:', error.config?.url)
    console.error('Params:', error.config?.params)
    res.status(500).json({ error: 'Error al consultar la Steam API.' })
  }
}
