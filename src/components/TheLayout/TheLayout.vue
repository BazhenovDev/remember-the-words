<script setup>
import TheHeader from "../TheHeader/TheHeader.vue";
import Button from "../Button/Button.vue";
import Card from "../Card/Card.vue";
import {ref} from "vue";

const cards = ref([
  {
    id: '01',
    word: 'unadmitted',
    translation: 'караван верблюдов',
    state: 'opened',
    status: 'pending',
  },
  {
    id: '02',
    word: 'winter',
    translation: 'зима',
    state: 'closed',
    status: 'success',
  },
  {
    id: '03',
    word: 'qwerty',
    translation: 'кракозябра',
    state: 'closed',
    status: 'pending',
  }, {
    id: '04',
    word: 'work',
    translation: 'отдых',
    state: 'closed',
    status: 'fail',
  }
])

function updateCard(payload) {
  if (!payload.id) return;
  const idx = cards.value.findIndex(item => item.id === payload.id);
  if (idx === -1) return;
  cards.value[idx] = {...cards.value[idx], ...payload};
}

</script>

<template>
  <TheHeader/>
  <div class="container">
    <div class="cards" v-if="cards.length > 0">
      <Card
          v-for="card in cards"
          :key="card.id"
          :card="card"
          @rotate="updateCard"
          @confirm="updateCard"
          @cancel="updateCard"/>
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