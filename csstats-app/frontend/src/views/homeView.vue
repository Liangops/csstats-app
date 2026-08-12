<template>
  <main class="home">
    <header class="home-header">
      <span class="eyebrow">COUNTER-STRIKE 2</span>
      <h1>STATS LOOKUP</h1>
      <p class="subtitle">Consulta las estadísticas globales de cualquier jugador</p>
    </header>

    <SearchBar :loading="loading" @search="handleSearch" />

    <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>
    <p v-if="warningMessage" class="warning-text">{{ warningMessage }}</p>

    <div v-if="player" class="dashboard">
      <PlayerCard :player="player" class="grid-avatar" />
      <SteamProfilePanel :player="player" class="grid-steam" />
      <LeetifyPanel v-if="leetify" :profile="leetify" class="grid-leetify" />
      <section v-else class="grid-leetify leetify-unavailable">LEETIFY: no hay un perfil público disponible para este SteamID.</section>

      <FaceitPanel class="grid-faceit" />

      <div v-if="stats" class="grid-stats">
        <StatsGrid :stats="stats.stats" />
      </div>

      <div v-if="mapStats.length" class="grid-maps">
        <MapBreakdown :maps="mapStats" />
      </div>

      <div v-if="lastMatch" class="grid-lastmatch">
        <LastMatchPanel :match="lastMatch" />
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchBar from '@/components/searchBar.vue'
import PlayerCard from '@/components/playerCard.vue'
import StatsGrid from '@/components/statsGrid.vue'
import MapBreakdown from '@/components/MapBreakdown.vue'
import LastMatchPanel from '@/components/lastMatchPanel.vue'
import LeetifyPanel from '@/components/leetifyPanel.vue'
import SteamProfilePanel from '@/components/steamProfilePanel.vue'
import FaceitPanel from '@/components/faceitPanel.vue'
import { fetchPlayerData } from '@/services/api.js'
import { statsArrayToObject, getMapStats, getLastMatchStats } from '@/utils/statsHelper.js'

const loading = ref(false)
const player = ref(null)
const stats = ref(null)
const errorMessage = ref('')
const warningMessage = ref('')
const leetify = ref(null)

const mapStats = computed(() => {
  if (!stats.value) return []
  return getMapStats(statsArrayToObject(stats.value.stats))
})

const lastMatch = computed(() => {
  if (!stats.value) return null
  return getLastMatchStats(statsArrayToObject(stats.value.stats))
})

async function handleSearch(query) {
  loading.value = true
  errorMessage.value = ''
  warningMessage.value = ''
  player.value = null
  stats.value = null
  leetify.value = null

  try {
    const data = await fetchPlayerData(query)
    player.value = data.player
    leetify.value = data.leetify || null

    if (data.warning) {
      warningMessage.value = data.warning
    } else {
      stats.value = data.stats
    }
  } catch (err) {
    errorMessage.value = err.response?.data?.error || 'Error al buscar el jugador. Intenta de nuevo.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4rem 1.5rem;
  gap: 1.8rem;
  min-height: 100vh;
}

.home-header {
  text-align: center;
  margin-bottom: 0.5rem;
}

.eyebrow {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  color: var(--ct);
  margin-bottom: 0.4rem;
}

.home-header h1 {
  font-family: var(--font-display);
  font-size: 2.6rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.subtitle {
  font-family: var(--font-body);
  color: var(--text-dim);
  font-size: 0.9rem;
  margin-top: 0.4rem;
}

.error-text {
  color: var(--danger);
  font-family: var(--font-mono);
  font-size: 0.85rem;
}

.warning-text {
  color: var(--t);
  font-family: var(--font-mono);
  font-size: 0.85rem;
}

.dashboard {
  width: 100%;
  max-width: 1120px;
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr) minmax(0, 1.25fr);
  gap: 1rem;
}

.grid-avatar { grid-column: 1; grid-row: span 2; }
.grid-steam { grid-column: 2; }

.grid-stats {
  grid-column: 1 / -1;
}

.grid-leetify { grid-column: 3; }
.grid-faceit { grid-column: 2 / -1; }
.leetify-unavailable { background: var(--panel); border: 1px solid var(--panel-border); border-left: 3px solid var(--text-dim); border-radius: 4px; padding: 1rem; font-family: var(--font-mono); font-size: .72rem; color: var(--text-dim); }

.grid-maps {
  grid-column: 1 / span 2;
}

.grid-lastmatch {
  grid-column: 3 / span 1;
}

@media (max-width: 760px) {
  .dashboard {
    grid-template-columns: 1fr;
  }
  .grid-maps,
  .grid-lastmatch,
  .grid-avatar,
  .grid-steam,
  .grid-leetify,
  .grid-faceit {
    grid-column: 1 / -1;
  }
}
</style>
