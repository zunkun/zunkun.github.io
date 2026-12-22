<template>
  <a class="back-top" href="#" aria-label="回到顶部" title="回到顶部" @click.prevent="handleClick">
    ↑
  </a>
</template>

<script setup>
const handleClick = () => {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};
</script>

<style scoped>
.back-top {
  position: fixed;
  right: 1.25rem;
  bottom: 1.5rem;
  z-index: 20;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 50%;
  background: var(--vp-c-bg);
  box-shadow: 0 4px 16px -8px rgba(0, 0, 0, 0.35);
  color: var(--vp-c-text-2);
  font-size: 1rem;
  text-decoration: none;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.back-top:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

@media (max-width: 640px) {
  .back-top {
    right: 0.75rem;
    bottom: 1rem;
  }
}
</style>
