<script setup>
import TheHeader from "../TheHeader/TheHeader.vue";
import Button from "../Button/Button.vue";
import Card from "../Card/Card.vue";
</script>

<template>
  <TheHeader/>
  <div class="container">
    <div class="cards">
      <Card/>
    </div>
    <Button>Начать игру</Button>
  </div>
</template>

<style scoped>

.container {
  flex: 1;
  display: grid;
  place-items: center;
  padding: 49px 0 65px;
  max-width: 1312px;
  margin: 0 auto;
}

.cards {
  display: grid;
  grid-template-columns: repeat(4, 250px);
  grid-auto-rows: 376px;
  gap: 66px 107px;
}

</style>