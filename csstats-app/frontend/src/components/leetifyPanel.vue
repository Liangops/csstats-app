<template>
  <section class="panel">
    <div class="panel-header">
      <div><span class="panel-title">LEETIFY</span><span class="panel-sub"> DATOS DE RENDIMIENTO</span></div>
      <a :href="profileUrl" target="_blank" rel="noopener noreferrer">VER EN LEETIFY ↗</a>
    </div>
    <div class="summary">
      <div><span>RATING</span><strong>{{ formatNumber(profile.ranks?.leetify) }}</strong></div>
      <div><span>PREMIER</span><strong>{{ formatNumber(profile.ranks?.premier, 0) }}</strong></div>
      <div><span>WINRATE</span><strong>{{ percent(profile.winrate) }}</strong></div>
      <div><span>PARTIDAS</span><strong>{{ formatNumber(profile.total_matches, 0) }}</strong></div>
    </div>
    <div class="details">
      <div v-for="metric in metrics" :key="metric.label" class="metric"><span>{{ metric.label }}</span><strong>{{ metric.value }}</strong></div>
    </div>
    <div v-if="recentMatch" class="recent">
      <span>ÚLTIMA PARTIDA LEETIFY</span>
      <strong :class="recentMatch.outcome">{{ recentMatch.outcome === 'win' ? 'VICTORIA' : 'DERROTA' }}</strong>
      <span>{{ mapName(recentMatch.map_name) }} · {{ recentMatch.score?.join(' — ') || 'Sin marcador' }}</span>
    </div>
    <p class="attribution">Datos proporcionados por <a href="https://leetify.com" target="_blank" rel="noopener noreferrer">Leetify</a>.</p>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ profile: { type: Object, required: true } })
const profileUrl = computed(() => `https://leetify.com/app/profile/${props.profile.steam64_id}`)
const recentMatch = computed(() => props.profile.recent_matches?.[0])
const metrics = computed(() => [
  { label: 'AIM', value: formatNumber(props.profile.rating?.aim) },
  { label: 'CLUTCH', value: signedNumber(props.profile.rating?.clutch) },
  { label: 'OPENING', value: signedNumber(props.profile.rating?.opening) },
  { label: 'HEAD ACCURACY', value: percent(props.profile.stats?.accuracy_head) },
  { label: 'POSICIÓN', value: formatNumber(props.profile.rating?.positioning) },
  { label: 'UTILIDAD', value: formatNumber(props.profile.rating?.utility) },
  { label: 'PREAIM', value: formatNumber(props.profile.stats?.preaim) },
  { label: 'REACCIÓN', value: props.profile.stats?.reaction_time_ms ? `${Math.round(props.profile.stats.reaction_time_ms)} ms` : '—' },
  { label: 'ACCURACY', value: percent(props.profile.stats?.accuracy_enemy_spotted) }
])

function formatNumber(value, decimals = 1) { return value == null ? '—' : Number(value).toLocaleString('es-VE', { maximumFractionDigits: decimals }) }
function percent(value) { return value == null ? '—' : `${(Number(value) * 100).toFixed(1)}%` }
function mapName(value) { return value ? value.replace(/^(de_|cs_)/, '').replaceAll('_', ' ').toUpperCase() : 'MAPA DESCONOCIDO' }
function signedNumber(value) {
  return value == null ? '—' : `${Number(value) > 0 ? '+' : ''}${Number(value).toFixed(2)}`
}
</script>

<style scoped>
.panel { background: var(--panel); border: 1px solid var(--panel-border); border-left: 3px solid #e65389; border-radius: 4px; padding: 1rem 1.2rem; width: 100%; }
.panel-header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid var(--panel-border); padding-bottom: .55rem; margin-bottom: .75rem; }.panel-title { font-family: var(--font-display); font-weight: 700; letter-spacing: .08em; }.panel-sub, .panel-header a, .summary span, .metric span, .recent span, .attribution { font-family: var(--font-mono); font-size: .65rem; color: var(--text-dim); }.panel-header a, .attribution a { color: #ee76a3; text-decoration: none; }.summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: .7rem; }.summary div, .metric { display: grid; gap: .18rem; }.summary strong { font-family: var(--font-display); font-size: 1.2rem; color: #ee76a3; }.details { display: grid; grid-template-columns: repeat(6, 1fr); gap: .6rem; margin-top: 1rem; padding-top: .75rem; border-top: 1px solid var(--panel-border); }.metric strong { font-family: var(--font-display); font-size: 1rem; }.recent { display: flex; gap: .55rem; align-items: center; margin-top: .9rem; padding-top: .7rem; border-top: 1px solid var(--panel-border); }.recent strong { font-family: var(--font-display); font-size: .85rem; }.recent strong.win { color: var(--ct); }.recent strong.loss { color: var(--danger); }.attribution { margin-top: .8rem; text-align: right; } @media (max-width: 760px) { .summary { grid-template-columns: repeat(2, 1fr); }.details { grid-template-columns: repeat(3, 1fr); }.panel-header { gap: .5rem; } } @media (max-width: 420px) { .details { grid-template-columns: repeat(2, 1fr); }.recent { align-items: flex-start; flex-direction: column; gap: .2rem; } }
</style>
