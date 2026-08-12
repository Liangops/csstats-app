<template>
  <section class="platform-status" aria-label="Estado de integraciones">
    <article class="platform steam">
      <span class="platform-name">STEAM</span>
      <strong>VERIFICADO</strong>
      <span>{{ statsAvailable ? 'Perfil y estadísticas de CS2 disponibles' : 'Perfil encontrado; estadísticas privadas o no disponibles' }}</span>
    </article>
    <article class="platform leetify" :class="{ unavailable: !leetify }">
      <span class="platform-name">LEETIFY</span>
      <strong>{{ leetify ? 'VERIFICADO' : 'NO DISPONIBLE' }}</strong>
      <span>{{ leetify ? 'Perfil público vinculado a este SteamID' : 'No hay perfil público o Leetify no respondió' }}</span>
    </article>
    <article class="platform faceit">
      <span class="platform-name">FACEIT</span>
      <strong>PENDIENTE</strong>
      <span>Conexión manual pendiente de tu validación de identidad.</span>
    </article>
  </section>
</template>

<script setup>
defineProps({
  leetify: { type: Object, default: null },
  statsAvailable: { type: Boolean, default: false }
})
</script>

<style scoped>
.platform-status { display: grid; grid-template-columns: repeat(3, 1fr); gap: .8rem; width: 100%; }
.platform { display: grid; gap: .2rem; padding: .85rem 1rem; background: var(--panel); border: 1px solid var(--panel-border); border-left: 3px solid var(--ct); border-radius: 4px; }
.platform.leetify { border-left-color: #e65389; }.platform.faceit { border-left-color: #ff5500; }.platform.unavailable { border-left-color: var(--text-dim); }
.platform-name, .platform span:last-child { font-family: var(--font-mono); font-size: .66rem; color: var(--text-dim); }
.platform-name { letter-spacing: .12em; }.platform strong { font-family: var(--font-display); font-size: .95rem; letter-spacing: .06em; color: var(--text); }
@media (max-width: 760px) { .platform-status { grid-template-columns: 1fr; } }
</style>
