<script setup>
import HearthIcon from "../Icons/HearthIcon.vue";
import {inject, ref} from "vue";
import {scoreKey} from "../../constants/constans.js";

const score = inject(scoreKey);

</script>

<template>
  <div class="score">
    <span class="score-number">{{score}}</span>
    <HearthIcon/>
  </div>
</template>

<style scoped>
  .score {
    padding: 12px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    border-radius: 36px;
    background-color: var(--color-bg-label);
  }
  .score-number {
    font-family: "Roboto", sans-serif;
    color: var(--color-accent);
    font-size: 16px;
    font-weight: 700;
  }
</style>