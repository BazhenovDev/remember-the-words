<script setup>
import TheHeader from "../TheHeader/TheHeader.vue";
import Button from "../Button/Button.vue";
import Card from "../Card/Card.vue";
import {nextTick, provide, ref} from "vue";
import HttpService from "../../services/http.service.js";
import {CARD_STATUS, scoreKey} from "../../constants/constans.js";

const http = new HttpService();
const cards = ref([]);
const inGame = ref(false);
const score = ref(0)
provide(scoreKey, score);

async function getWords() {
  try {
    const data = await http.getWords();
    cards.value = data.map((item, index) => {
      return {
        id: index + 1 < 10 ? `0${index + 1}` : `${index + 1}`,
        state: 'opened',
        status: 'pending',
        ...item,
      }
    })
  } catch (e) {
    console.error(e);
  }
}

async function startGame() {
  inGame.value = true;
  await getWords();
}

async function restartGame() {
  await getWords();
  await nextTick();
  window.scrollTo({top: 0,  behavior: "smooth" });
  score.value = 0;
}

function updateCard(payload) {
  if (!payload.id) return;
  const idx = cards.value.findIndex(item => item.id === payload.id);
  if (idx === -1) return;
  Object.assign(cards.value[idx], payload);
  if (payload.status === CARD_STATUS.SUCCESS) {
    score.value += 10;
  } else if (payload.status === CARD_STATUS.FAIL) {
    score.value -= 4;
  }
}

</script>

<template>
  <TheHeader/>
  <div class="container">
    <template v-if="cards.length > 0 && inGame">
      <div class="cards">
        <Card
            v-for="card in cards"
            :key="card.id"
            :card="card"
            @rotate="updateCard"
            @confirm="updateCard"
            @cancel="updateCard"/>
      </div>
      <Button @click="restartGame">Начать заново</Button>
    </template>
    <Button v-else @click="startGame">Начать игру</Button>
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
  margin-bottom: 100px;
}

</style>