<template>
  <section class="steam-panel">
    <div class="steam-heading"><span class="steam-mark">●</span><span>STEAM</span><strong>{{ player.personaname }}</strong></div>
    <div class="steam-data">
      <div><span>PERFIL</span><strong>{{ profileVisibility }}</strong></div>
      <div><span>STEAMID64</span><strong class="small-value">{{ player.steamid }}</strong></div>
      <div><span>CUENTA CREADA</span><strong>{{ createdAt }}</strong></div>
      <div><span>ESTADO</span><strong>{{ presence }}</strong></div>
    </div>
    <a :href="player.profileurl" target="_blank" rel="noopener noreferrer">ABRIR PERFIL DE STEAM ↗</a>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ player: { type: Object, required: true } })
const profileVisibility = computed(() => props.player.communityvisibilitystate === 3 ? 'Público' : 'Privado o limitado')
const presence = computed(() => ({ 0: 'Desconectado', 1: 'En línea', 2: 'Ocupado', 3: 'Ausente', 4: 'Durmiendo', 5: 'Buscando intercambio', 6: 'Buscando partida' })[props.player.personastate] || 'Desconocido')
const createdAt = computed(() => props.player.timecreated ? new Date(props.player.timecreated * 1000).toLocaleDateString('es-VE', { year: 'numeric', month: 'short' }) : 'No disponible')
</script>

<style scoped>
.steam-panel { display: flex; flex-direction: column; background: var(--panel); border: 1px solid var(--panel-border); border-radius: 4px; padding: 1rem 1.15rem; min-width: 0; }.steam-heading { display: flex; align-items: center; gap: .45rem; font-family: var(--font-display); font-size: 1.1rem; letter-spacing: .06em; }.steam-mark { color: #c7ccd4; font-size: 1.4rem; }.steam-heading strong { margin-left: .35rem; color: var(--text); font-size: 1.2rem; overflow: hidden; text-overflow: ellipsis; }.steam-data { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .85rem 1.15rem; margin: 1rem 0; }.steam-data div { display: grid; gap: .18rem; }.steam-data span, a { color: var(--text-dim); font-family: var(--font-mono); font-size: .64rem; }.steam-data strong { font-family: var(--font-display); font-size: 1rem; }.steam-data .small-value { font-family: var(--font-mono); font-size: .7rem; overflow: hidden; text-overflow: ellipsis; }.steam-panel a { margin-top: auto; color: var(--ct); text-decoration: none; letter-spacing: .04em; } @media (max-width: 440px) { .steam-data { grid-template-columns: 1fr; } }
</style>
