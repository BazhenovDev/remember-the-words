<script setup>
import Score from "../Score/Score.vue";
</script>

<template>
<header class="header">

  <p class="header-title">Запомни слово</p>

  <Score :score="10"></Score>
</header>
</template>

<style scoped>
.header {
  padding: 37px 62px 36px 66px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex: 0;
}
.header-title {
  font-size: 16px;
  font-family: "Roboto", sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  line-height: 24px;
  color: var(--color-text-gray);
}
</style>