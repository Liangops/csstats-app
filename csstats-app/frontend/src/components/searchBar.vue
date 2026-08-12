<template>
  <div class="search-bar">
    <div class="console-label">
      <span class="dot dot-ct"></span>
      <span class="dot dot-t"></span>
      <span>PLAYER_LOOKUP.EXE</span>
    </div>
    <form @submit.prevent="handleSearch">
      <span class="prompt">&gt;</span>
      <input
        v-model="searchInput"
        type="text"
        placeholder="steamID64, vanity url o link de perfil"
        class="search-input"
        :disabled="loading"
      />
      <button type="submit" class="search-button" :disabled="loading || !searchInput.trim()">
        {{ loading ? 'BUSCANDO' : 'BUSCAR' }}
      </button>
    </form>
    <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['search'])

const searchInput = ref('')
const errorMessage = ref('')

function handleSearch() {
  const value = searchInput.value.trim()

  if (!value) {
    errorMessage.value = 'Escribe un SteamID, vanity URL o link de perfil.'
    return
  }

  errorMessage.value = ''
  emit('search', value)
}
</script>

<style scoped>
.search-bar {
  width: 100%;
  max-width: 560px;
}

.console-label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-dim);
  letter-spacing: 0.1em;
  margin-bottom: 0.5rem;
  padding-left: 0.2rem;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.dot-ct { background-color: var(--ct); }
.dot-t { background-color: var(--t); }

.search-bar form {
  display: flex;
  align-items: stretch;
  background-color: var(--panel);
  border: 1px solid var(--panel-border);
  border-radius: 4px;
  overflow: hidden;
}

.prompt {
  display: flex;
  align-items: center;
  padding: 0 0 0 1rem;
  font-family: var(--font-mono);
  color: var(--ct);
  font-weight: 600;
}

.search-input {
  flex: 1;
  padding: 0.85rem 0.6rem;
  border: none;
  background: transparent;
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 0.95rem;
}

.search-input:focus {
  outline: none;
}

.search-input::placeholder {
  color: var(--text-dim);
}

.search-input:disabled {
  opacity: 0.5;
}

.search-button {
  padding: 0 1.4rem;
  border: none;
  background-color: var(--ct);
  color: var(--ink);
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: 0.05em;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.search-button:hover:not(:disabled) {
  background-color: #5f8fe0;
}

.search-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.error-text {
  color: var(--danger);
  font-family: var(--font-mono);
  font-size: 0.8rem;
  margin-top: 0.5rem;
  padding-left: 0.2rem;
}
</style>
