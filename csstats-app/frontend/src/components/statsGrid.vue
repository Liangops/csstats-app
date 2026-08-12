<template>
  <div class="stats-columns">
    <div class="panel">
      <div class="panel-header">
        <span class="panel-title">COMBATE</span>
        <span class="panel-sub">TOTALES</span>
      </div>
      <div class="stat-row" v-for="s in combatStats" :key="s.label">
        <span class="stat-label">{{ s.label }}</span>
        <span class="stat-value" :class="s.accent">{{ s.value }}</span>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <span class="panel-title">PRECISIÓN</span>
        <span class="panel-sub">TIROS</span>
      </div>
      <div class="stat-row" v-for="s in accuracyStats" :key="s.label">
        <span class="stat-label">{{ s.label }}</span>
        <span class="stat-value" :class="s.accent">{{ s.value }}</span>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <span class="panel-title">PROGRESIÓN</span>
        <span class="panel-sub">CARRERA</span>
      </div>
      <div class="stat-row" v-for="s in progressionStats" :key="s.label">
        <span class="stat-label">{{ s.label }}</span>
        <span class="stat-value" :class="s.accent">{{ s.value }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { statsArrayToObject, calculateDerivedStats } from '@/utils/statsHelper.js'

const props = defineProps({
  stats: {
    type: Array,
    required: true
  }
})

const derived = computed(() => calculateDerivedStats(statsArrayToObject(props.stats)))

const combatStats = computed(() => [
  { label: 'Kills', value: derived.value.kills.toLocaleString(), accent: 'accent-ct' },
  { label: 'Deaths', value: derived.value.deaths.toLocaleString(), accent: 'accent-t' },
  { label: 'K/D Ratio', value: derived.value.kd, accent: 'accent-ct' },
  { label: 'Headshot %', value: `${derived.value.headshotPercent}%`, accent: 'accent-danger' }
])

const accuracyStats = computed(() => [
  { label: 'Precisión general', value: `${derived.value.accuracy}%`, accent: '' },
  { label: 'Rondas jugadas', value: derived.value.roundsPlayed.toLocaleString(), accent: '' }
])

const progressionStats = computed(() => [
  { label: 'Winrate', value: `${derived.value.winRatePercent}%`, accent: 'accent-ct' },
  { label: 'MVPs', value: derived.value.mvps.toLocaleString(), accent: 'accent-t' },
  { label: 'Horas jugadas', value: derived.value.hoursPlayed.toLocaleString(), accent: '' },
  { label: 'Partidas ganadas', value: `${derived.value.matchesWon}/${derived.value.matchesPlayed}`, accent: '' }
])
</script>

<style scoped>
.stats-columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.8rem;
  width: 100%;
}

.panel {
  background-color: var(--panel);
  border: 1px solid var(--panel-border);
  border-radius: 4px;
  padding: 1rem 1.2rem;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-bottom: 1px solid var(--panel-border);
  padding-bottom: 0.5rem;
  margin-bottom: 0.6rem;
}

.panel-title {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.panel-sub {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--text-dim);
  letter-spacing: 0.05em;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.4rem 0;
  border-bottom: 1px solid var(--panel-border);
}

.stat-row:last-child {
  border-bottom: none;
}

.stat-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-dim);
}

.stat-value {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text);
}

.stat-value.accent-ct { color: var(--ct); }
.stat-value.accent-t { color: var(--t); }
.stat-value.accent-danger { color: var(--danger); }

@media (max-width: 760px) {
  .stats-columns {
    grid-template-columns: 1fr;
  }
}
</style>