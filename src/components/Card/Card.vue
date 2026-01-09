<script setup>
import {ref} from "vue";
import ConfirmIcon from "../Icons/ConfirmIcon.vue";
import CancelIcon from "../Icons/CancelIcon.vue";

const props = defineProps({
  data: {
    type: Object,
    required: true,
  }
});

const showIcon = ref(false);
const result = ref(false);

const showFront = ref(true);

function rotateCard() {
  showFront.value = !showFront.value;
}

function confirm() {
  showIcon.value = true;
  result.value = true;
}

function cancel() {
  showIcon.value = true;
  result.value = false;
}

</script>

<template>
  <article class="card-wrapper">
    <div class="card-flipper" :class="{back: !showFront}">
      <div class="card card-front">
        <div class="card-body">
          <span class="card-number">{{ props.data.id }}</span>
          <p class="card-text">{{ props.data.text }}</p>
          <button class="card-button" @click="rotateCard">
            ПЕРЕВЕНУТЬ
          </button>
        </div>
      </div>
      <div class="card card-back">
        <div class="card-body">
          <span class="card-icon" v-if="showIcon">
            <CancelIcon v-if="!result" size="39" />
            <ConfirmIcon v-if="result" size="39" />
          </span>
          <span class="card-number">{{ props.data.id }}</span>
          <p class="card-text">{{ props.data.textRu }}</p>
          <div class="card-actions" v-if="!showIcon">
            <button class="card-action" @click.stop="cancel">
              <CancelIcon :size="20"></CancelIcon>
            </button>
            <button class="card-action" @click.stop="confirm">
              <ConfirmIcon :size="20"></ConfirmIcon>
            </button>
          </div>

          <button class="card-button" v-if="showIcon" @click="rotateCard">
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