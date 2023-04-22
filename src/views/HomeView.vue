<template>
  <div class="w-100">
    <b-button v-for="(fixture, route) in this.fixtures" :to="`/weather/${route}`">{{ fixture.name }}</b-button>
  </div>
</template>
