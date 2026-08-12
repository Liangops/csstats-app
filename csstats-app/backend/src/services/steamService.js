import axios from 'axios'

const STEAM_API_BASE = 'https://api.steampowered.com'
const CS2_APP_ID = 730

function getApiKey() {
  return process.env.STEAM_API_KEY
}

export async function resolveVanityUrl(vanity) {
  const { data } = await axios.get(`${STEAM_API_BASE}/ISteamUser/ResolveVanityURL/v0001/`, {
    params: { key: getApiKey(), vanityurl: vanity }
  })
  return data.response
}

export async function getPlayerSummaries(steamid) {
  const { data } = await axios.get(`${STEAM_API_BASE}/ISteamUser/GetPlayerSummaries/v0002/`, {
    params: { key: getApiKey(), steamids: steamid }
  })
  return data.response.players[0] || null
}

export async function getUserStatsForGame(steamid) {
  const { data } = await axios.get(`${STEAM_API_BASE}/ISteamUserStats/GetUserStatsForGame/v0002/`, {
    params: { key: getApiKey(), steamid, appid: CS2_APP_ID }
  })
  return data.playerstats
}

export async function getLeetifyProfile(steamid) {
  const headers = process.env.LEETIFY_API_KEY
    ? { Authorization: `Bearer ${process.env.LEETIFY_API_KEY}` }
    : undefined

  const { data } = await axios.get('https://api-public.cs-prod.leetify.com/v3/profile', {
    params: { steam64_id: steamid },
    headers
  })

  return data
}
