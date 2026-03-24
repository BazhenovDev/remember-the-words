<script setup>
import ConfirmIcon from "../Icons/ConfirmIcon.vue";
import CancelIcon from "../Icons/CancelIcon.vue";
import {CARD_STATE, CARD_STATUS} from "../../constants/constans.js";

const {card} = defineProps({
  card: {
    type: Object,
    required: true,
  }
});
const emit = defineEmits(['rotate', 'confirm', 'cancel']);

function toggle() {
  emit('rotate', {
    id: card.id,
    state: card.state === CARD_STATE.CLOSED
        ? CARD_STATE.OPENED
        : CARD_STATE.CLOSED
  });
}

function confirm() {
  emit('confirm', {
    id: card.id,
    status: CARD_STATUS.SUCCESS
  });
}

function cancel() {
  emit('cancel', {
    id: card.id,
    status: CARD_STATUS.FAIL
  });
}

</script>

<template>
  <article class="card-wrapper">
    <div class="card-flipper" :class="{back: card.state === CARD_STATE.CLOSED}">
      <div class="card card-front">
        <div class="card-body">
          <span class="card-number">{{ card.id }}</span>
          <p class="card-text">{{ card.word }}</p>
          <button class="card-button" @click="toggle">
            ПЕРЕВЕРНУТЬ
          </button>
        </div>
      </div>
      <div class="card card-back">
        <div class="card-body">
          <span class="card-icon" v-if="card.status !== CARD_STATUS.PENDING">
            <CancelIcon v-if="card.status === CARD_STATUS.FAIL" size="39"/>
            <ConfirmIcon v-if="card.status === CARD_STATUS.SUCCESS" size="39"/>
          </span>
          <span class="card-number">{{ card.id }}</span>
          <p class="card-text">{{ card.translation }}</p>
          <div class="card-actions" v-if="card.status === CARD_STATUS.PENDING">
            <button class="card-action" @click.stop="cancel">
              <CancelIcon :size="20"></CancelIcon>
            </button>
            <button class="card-action" @click.stop="confirm">
              <ConfirmIcon :size="20"></ConfirmIcon>
            </button>
          </div>

          <button class="card-button" v-else @click="toggle">
            ЗАВЕРШЕНО
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>

.card-wrapper {
  position: relative;
  height: 100%;
  width: 100%;
  perspective: 1000px;
}

.card-flipper {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.card-flipper.back {
  transform: rotateY(180deg);
}

.card {
  padding: 28px 19px;
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 16px;
  background-color: var(--color-white);
}

.card-back {
  transform: rotateY(180deg);
}

.card:hover {
  filter: drop-shadow(10px 10px 10px rgba(0, 0, 0, 0.05));
}

.card-body {
  position: relative;
  border: 1px solid var(--color-bg-label);
  border-radius: 12px;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  padding: 10px;
}

.card-text {
  text-align: center;
}

.card-number {
  position: absolute;
  top: -8px;
  background-color: var(--color-white);
  left: 16px;
  font-size: 14px;
  font-family: "Roboto", sans-serif;
  font-weight: 400;
  color: var(--color-black);
}

.card-icon {
  position: absolute;
  top: -18px;
  animation: showIcon 0.3s ease;
}

.card-actions {
  padding: 0 9px;
  position: absolute;
  bottom: -12px;
  display: flex;
  gap: 32px;
  justify-content: space-between;
  background-color: var(--color-white);
}

.card-button {
  position: absolute;
  bottom: -9px;
  font-size: 12px;
  line-height: 18px;
  padding: 0 4px;
  border: none;
  color: var(--color-black);
  font-family: "Roboto", sans-serif;
  font-weight: 700;
  background-color: var(--color-white);
  letter-spacing: 1px;
  cursor: pointer;
  text-transform: uppercase;
}

.card-action {
  display: grid;
  place-items: center;
  height: 24px;
  width: 24px;
  cursor: pointer;
  border: none;
  background-color: var(--color-white);
}

@keyframes showIcon {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

</style>