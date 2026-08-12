<template>
  <div class="panel">
    <div class="panel-header">
      <span class="panel-title">MAPAS MÁS JUGADOS</span>
      <span class="panel-sub">POR RONDAS</span>
    </div>
    <div class="map-list">
      <div class="map-row" v-for="map in maps" :key="map.key">
        <span class="map-name">{{ map.label }}</span>
        <div class="map-bar-track">
          <div class="map-bar-fill" :style="{ width: map.winratePercent + '%' }"></div>
        </div>
        <span class="map-winrate">{{ map.winratePercent }}%</span>
        <span class="map-rounds">{{ map.rounds.toLocaleString() }} rondas</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  maps: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
.panel {
  background-color: var(--panel);
  border: 1px solid var(--panel-border);
  border-radius: 4px;
  padding: 1rem 1.2rem;
  width: 100%;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-bottom: 1px solid var(--panel-border);
  padding-bottom: 0.5rem;
  margin-bottom: 0.7rem;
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

.map-list {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.map-row {
  display: grid;
  grid-template-columns: 90px 1fr 40px 90px;
  align-items: center;
  gap: 0.6rem;
}

.map-name {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text);
  text-transform: uppercase;
}

.map-bar-track {
  height: 5px;
  background-color: var(--ink);
  border-radius: 3px;
  overflow: hidden;
}

.map-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--ct), var(--t));
  border-radius: 3px;
}

.map-winrate {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ct);
  text-align: right;
}

.map-rounds {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--text-dim);
  text-align: right;
}

@media (max-width: 520px) {
  .map-row {
    grid-template-columns: 70px 1fr 34px;
  }
  .map-rounds {
    display: none;
  }
}
</style>