<template>
  <section class="faceit-panel">
    <div><span class="brand">FACEIT</span><strong>INTEGRACIÓN PENDIENTE</strong></div>
    <p>La consulta de FACEIT se habilitará cuando completes la validación de identidad en tu cuenta. Esta página no solicita ni almacena documentos.</p>
    <span class="status">ESTADO: VALIDACIÓN MANUAL REQUERIDA</span>
  </section>
</template>

<style scoped>
.faceit-panel { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 1rem; background: var(--panel); border: 1px solid var(--panel-border); border-left: 3px solid #ff5500; border-radius: 4px; padding: .9rem 1.2rem; }.faceit-panel div { display: grid; gap: .15rem; }.brand, strong { font-family: var(--font-display); font-weight: 700; letter-spacing: .07em; }.brand { color: #ff6a20; }.faceit-panel strong { font-size: .82rem; }.faceit-panel p, .status { font-family: var(--font-mono); font-size: .68rem; color: var(--text-dim); }.status { color: var(--t); white-space: nowrap; } @media (max-width: 760px) { .faceit-panel { grid-template-columns: 1fr; gap: .45rem; }.status { white-space: normal; } }
</style>
