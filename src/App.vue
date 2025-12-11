<script setup>

import {ref} from "vue";
const currentData = ref(new Date().toLocaleString("ru-RU"))


</script>

<template>

  <p>Текущая дата: {{currentData}}</p>

</template>

<style scoped>
</style>
