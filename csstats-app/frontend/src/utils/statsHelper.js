/**
 * Convierte el array de stats de Steam [{name, value}, ...]
 * a un objeto plano { total_kills: 2415, total_deaths: 2580, ... }
 */
export function statsArrayToObject(statsArray) {
  const obj = {}
  for (const stat of statsArray) {
    obj[stat.name] = stat.value
  }
  return obj
}

/**
 * Calcula métricas derivadas que Steam no da directo.
 */
export function calculateDerivedStats(statsObj) {
  const kills = statsObj.total_kills || 0
  const deaths = statsObj.total_deaths || 0
  const headshots = statsObj.total_kills_headshot || 0
  const wins = statsObj.total_wins || 0
  const roundsPlayed = statsObj.total_rounds_played || 0
  const shotsHit = statsObj.total_shots_hit || 0
  const shotsFired = statsObj.total_shots_fired || 0
  const matchesWon = statsObj.total_matches_won || 0
  const matchesPlayed = statsObj.total_matches_played || 0
  const secondsPlayed = statsObj.total_time_played || 0

  return {
    kd: deaths > 0 ? (kills / deaths).toFixed(2) : kills.toFixed(2),
    headshotPercent: kills > 0 ? ((headshots / kills) * 100).toFixed(1) : '0.0',
    accuracy: shotsFired > 0 ? ((shotsHit / shotsFired) * 100).toFixed(1) : '0.0',
    winRatePercent: matchesPlayed > 0 ? ((matchesWon / matchesPlayed) * 100).toFixed(1) : '0.0',
    hoursPlayed: Math.round(secondsPlayed / 3600),
    mvps: statsObj.total_mvps || 0,
    kills,
    deaths,
    wins,
    roundsPlayed,
    matchesPlayed,
    matchesWon
  }
  
}
const MAP_NAME_LABELS = {
  cs_italy: 'Italy',
  de_cbble: 'Cobblestone',
  de_dust2: 'Dust II',
  de_inferno: 'Inferno',
  de_nuke: 'Nuke',
  de_train: 'Train',
  de_vertigo: 'Vertigo',
  ar_baggage: 'Baggage'
}

export function getMapStats(statsObj) {
  const maps = {}

  for (const key in statsObj) {
    const roundsMatch = key.match(/^total_rounds_map_(.+)$/)
    const winsMatch = key.match(/^total_wins_map_(.+)$/)

    if (roundsMatch) {
      const mapKey = roundsMatch[1]
      maps[mapKey] = maps[mapKey] || { rounds: 0, wins: 0 }
      maps[mapKey].rounds = statsObj[key]
    }
    if (winsMatch) {
      const mapKey = winsMatch[1]
      maps[mapKey] = maps[mapKey] || { rounds: 0, wins: 0 }
      maps[mapKey].wins = statsObj[key]
    }
  }

  return Object.entries(maps)
    .map(([key, val]) => ({
      key,
      label: MAP_NAME_LABELS[key] || key.replace(/^(de_|cs_|ar_)/, ''),
      rounds: val.rounds,
      wins: val.wins,
      winratePercent: val.rounds > 0 ? ((val.wins / val.rounds) * 100).toFixed(0) : '0'
    }))
    .filter((m) => m.rounds > 0)
    .sort((a, b) => b.rounds - a.rounds)
    .slice(0, 6)
}

export function getLastMatchStats(statsObj) {
  const match = {
    kills: statsObj.last_match_kills || 0,
    deaths: statsObj.last_match_deaths || 0,
    mvps: statsObj.last_match_mvps || 0,
    damage: statsObj.last_match_damage || 0,
    rounds: statsObj.last_match_rounds || 0,
    wins: statsObj.last_match_wins || 0,
    ctWins: statsObj.last_match_ct_wins || 0,
    tWins: statsObj.last_match_t_wins || 0
  }

  return Object.values(match).some((value) => value > 0) ? match : null
}
