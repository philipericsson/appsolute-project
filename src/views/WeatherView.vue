<template>
  <div class="weather">
    <!-- <b-card :img-src="`${this.baseDir}images/${this.fixtures[this.$route.params.city_key].img}`"> -->
      <h3>
        {{this.fixtures[this.$route.params.city_key].name}}
      </h3>
      <b-button to="/">Home</b-button>
    <!-- </b-card> -->
  </div>
</template>
