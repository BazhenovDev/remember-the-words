<script setup>
import TheHeader from "../TheHeader/TheHeader.vue";
import Button from "../Button/Button.vue";
import Card from "../Card/Card.vue";

const cardInfo = [
  {
    id: '01',
    text: 'unadmitted',
    textRu: 'Текст 1',
  },{
    id: '02',
    text: 'armour-piercer',
    textRu: 'Текст 2',
  },{
    id: '03',
    text: 'stamen',
    textRu: 'Текст 3',
  },{
    id: '04',
    text: 'vino',
    textRu: 'Текст 4',
  },{
    id: '05',
    text: 'pollination',
    textRu: 'Текст 5',
  },
]

</script>

<template>
  <TheHeader/>
  <div class="container">
    <div class="cards">
      <Card v-for="card in cardInfo" :key="card.id" :data="card"></Card>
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