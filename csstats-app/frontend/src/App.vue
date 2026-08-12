<template>
  <RouterView />
</template>

<script setup>
import { RouterView } from 'vue-router'
</script>

<style>
:root {
  --ink: #0a0d12;
  --panel: #131820;
  --panel-border: #232b36;
  --ct: #4a7fdb;
  --t: #cb9862;
  --danger: #e44c41;
  --text: #edeff3;
  --text-dim: #7c8797;

  --font-display: 'Rajdhani', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
  --font-body: 'Inter', sans-serif;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-color: var(--ink);
  color: var(--text);
  font-family: var(--font-body);
  background-image:
    linear-gradient(var(--panel-border) 1px, transparent 1px),
    linear-gradient(90deg, var(--panel-border) 1px, transparent 1px);
  background-size: 48px 48px;
  background-attachment: fixed;
  background-position: center;
  position: relative;
}

body::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--ct), transparent 40%, transparent 60%, var(--t));
  z-index: 100;
}

@media (prefers-reduced-motion: no-preference) {
  .radar-ring {
    animation: radar-spin 18s linear infinite;
  }
}

@keyframes radar-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>