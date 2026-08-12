<template>
  <div class="panel">
    <div class="panel-header">
      <span class="panel-title">ÚLTIMA PARTIDA</span>
      <span class="panel-sub" :class="resultClass">{{ resultLabel }}</span>
    </div>
    <div class="last-match-grid">
      <div class="lm-stat">
        <span class="lm-value">{{ match.kills }}</span>
        <span class="lm-label">Kills</span>
      </div>
      <div class="lm-stat">
        <span class="lm-value">{{ match.deaths }}</span>
        <span class="lm-label">Deaths</span>
      </div>
      <div class="lm-stat">
        <span class="lm-value">{{ match.mvps }}</span>
        <span class="lm-label">MVPs</span>
      </div>
      <div class="lm-stat">
        <span class="lm-value">{{ match.damage.toLocaleString() }}</span>
        <span class="lm-label">Daño</span>
      </div>
    </div>
    <div class="lm-rounds">
      <span class="lm-side ct">CT {{ match.ctWins }}</span>
      <span class="lm-divider">—</span>
      <span class="lm-side t">T {{ match.tWins }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  match: {
    type: Object,
    required: true
  }
})

const resultLabel = computed(() => (props.match.wins > 0 ? 'VICTORIA' : 'DERROTA'))
const resultClass = computed(() => (props.match.wins > 0 ? 'win' : 'loss'))
</script>

<style scoped>
.panel {
  background-color: var(--panel);
  border: 1px solid var(--panel-border);
  border-radius: 4px;
  padding: 1rem 1.2rem;
  width: 100%;
  height: 100%;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-bottom: 1px solid var(--panel-border);
  padding-bottom: 0.5rem;
  margin-bottom: 0.8rem;
}

.panel-title {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.panel-sub {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.05em;
}

.panel-sub.win { color: var(--ct); }
.panel-sub.loss { color: var(--danger); }

.last-match-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.6rem;
  margin-bottom: 0.8rem;
}

.lm-stat {
  text-align: center;
}

.lm-value {
  display: block;
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
}

.lm-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  color: var(--text-dim);
  text-transform: uppercase;
  margin-top: 0.2rem;
}

.lm-rounds {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding-top: 0.6rem;
  border-top: 1px solid var(--panel-border);
}

.lm-side.ct { color: var(--ct); }
.lm-side.t { color: var(--t); }
.lm-divider { color: var(--text-dim); }
</style>