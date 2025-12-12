<script setup>

</script>

<template>
  <button class="button">
    <slot/>
  </button>
</template>

<style scoped>
.button {
  font-family: var(--font), sans-serif;
  font-weight: 400;
  background-color: var(--color-btn);
  border: none;
  border-radius: 100px;
  width: 335px;
  padding: 16px 10px;
  color: var(--color-text);
  font-weight: 400;
  font-size: 24px;
  line-height: 36px;
  text-align: center;
  cursor: pointer;
  transition: all .3s ease;
}
.button:hover {
  background-color: var(--color-btn-hover);
}
</style>