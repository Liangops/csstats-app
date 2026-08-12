<template>
  <div class="player-card compact-card">
    <div class="avatar-wrap">
      <svg class="radar-ring" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="48" fill="none" stroke="var(--ct)" stroke-width="0.5" opacity="0.5" />
        <circle cx="50" cy="50" r="36" fill="none" stroke="var(--ct)" stroke-width="0.5" opacity="0.3" />
        <line x1="50" y1="2" x2="50" y2="98" stroke="var(--ct)" stroke-width="0.4" opacity="0.25" />
        <line x1="2" y1="50" x2="98" y2="50" stroke="var(--ct)" stroke-width="0.4" opacity="0.25" />
      </svg>
      <img :src="player.avatarfull" :alt="player.personaname" class="avatar" />
    </div>

    <div class="player-info">
      <span class="eyebrow">JUGADOR IDENTIFICADO</span>
      <h2>{{ player.personaname }}</h2>
      <p class="member-since">En Steam desde {{ formattedDate }}</p>
      <a :href="player.profileurl" target="_blank" rel="noopener noreferrer" class="profile-link">
        VER PERFIL DE STEAM →
      </a>
    </div>
    <div class="source-links">
      <a :href="player.profileurl" target="_blank" rel="noopener noreferrer">STEAM</a>
      <a :href="leetifyUrl" target="_blank" rel="noopener noreferrer">LEETIFY</a>
      <span>FACEIT PENDIENTE</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  player: {
    type: Object,
    required: true
  }
})

const leetifyUrl = computed(() => `https://leetify.com/app/profile/${props.player.steamid}`)

const formattedDate = computed(() => {
  if (!props.player.timecreated) return 'fecha desconocida'
  const date = new Date(props.player.timecreated * 1000)
  return date.toLocaleDateString('es-DO', { year: 'numeric', month: 'long' })
})
</script>

<style scoped>
.player-card {
  display: flex;
  align-items: center;
  gap: 1.4rem;
  background-color: var(--panel);
  border: 1px solid var(--panel-border);
  border-left: 3px solid var(--ct);
  border-radius: 4px;
  padding: 1.3rem 1.5rem;
  width: 100%;
}

.compact-card { flex-direction: column; justify-content: center; padding: 1rem; gap: .65rem; }
.compact-card .player-info { text-align: center; min-width: 0; }
.compact-card .profile-link { display: none; }
.source-links { display: grid; gap: .35rem; text-align: center; }.source-links a, .source-links span { font-family: var(--font-mono); font-size: .64rem; text-decoration: none; color: var(--text-dim); }.source-links a:first-child { color: var(--ct); }.source-links a:nth-child(2) { color: #ee76a3; }.source-links span { color: #ff7b40; }

.avatar-wrap {
  position: relative;
  width: 72px;
  height: 72px;
  flex-shrink: 0;
}

.radar-ring {
  position: absolute;
  inset: -14px;
  width: calc(100% + 28px);
  height: calc(100% + 28px);
}

.avatar {
  position: relative;
  width: 72px;
  height: 72px;
  border-radius: 4px;
  display: block;
  z-index: 1;
}

.eyebrow {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  color: var(--ct);
  margin-bottom: 0.2rem;
}

.player-info h2 {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.member-since {
  font-family: var(--font-mono);
  color: var(--text-dim);
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

.profile-link {
  display: inline-block;
  color: var(--t);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-decoration: none;
  margin-top: 0.5rem;
  letter-spacing: 0.03em;
}

.profile-link:hover {
  text-decoration: underline;
}
</style>
