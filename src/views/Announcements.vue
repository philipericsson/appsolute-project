<script setup>
</script>

<!-- <script src="https://kit.fontawesome.com/75436a9dca.js" crossorigin="anonymous"></script> -->

<template>
  <b-container fluid style="margin-bottom: 5rem;">
    <div class="accordion" role="tablist">
      <b-card no-body class="mb-1" v-for="(announ, key) in announcements" :key="key">
        <b-card-header id ="headline" header-tag="header" class="p-1 d-flex justify-content-between" role="tab">
          <div>
            <img v-if= "announ.type == 'info'" src="/src/assets/info.png" style="width:20px;height:20px;margin:0 10px 0 10px" alt="">
            <img v-if= "announ.type == 'job'" src="/src/assets/job.png" style="width:20px;height:20px;margin:0 10px 0 10px" alt="">
            <img v-if= "announ.type == 'social'" src="/src/assets/network.png" style="width:20px;height:20px;margin:0 10px 0 10px" alt="">
            <b-button block v-b-toggle="key" style="background-color:#B31B1B; color: white;">{{ announ.title }}</b-button>
          </div>
          <div id="date" class="pr-2">{{ announ.date }}</div>
        </b-card-header>
        <b-collapse :id="key" :visible="announ.visible" accordion="my-accordion" role="tabpanel">
          <b-card-body>
            <b-card-text>{{ announ.content }}</b-card-text>
          </b-card-body>
        </b-collapse>
      </b-card>

    </div>
  </b-container>
</template>

<style>
@media (max-width: 996px) {
  #headline{
    flex-direction: row;
    align-items: center;
  }
}

@media (max-width: 576px) {
  #headline{
    flex-direction: column;
    align-items: start;
  }
  #date{
    margin-left: 40px;
  }
}

</style>
