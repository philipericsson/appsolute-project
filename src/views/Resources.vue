<script setup>
import InfoCard from '@/components/InfoCard.vue'
</script>

<template>

<b-row align-h="center" style="margin: 20px 0 20px 0;">
  <b-col class="col-sm-6 col-8">
    <input class="form-control form-control-lg form-control-borderless" type="search" placeholder="Search topics or keywords">
  </b-col>
  <b-col class="col-sm-2 col-4">
    <button class="btn btn-lg w-100" type="submit" style="background-color:#B31B1B; color: white;">Search</button>
  </b-col>
</b-row>

<b-card no-body>
    <b-tabs card>
      <b-tab title="Research" active>
        <!-- <b-card-text>Tab contents 1</b-card-text> -->
        <b-row>
          <!-- {{ this.research[key].title}} -->
          <b-col id="card" class="col-sm-6 col-md-4 col-12" v-for="(research, key) in this.research">
            <InfoCard :item="this.research[key]" />
          </b-col>
        </b-row>
      </b-tab>
      <b-tab title="Labs">
        <!-- <b-card-text>Tab contents 2</b-card-text> -->
        <b-row>
          <!-- {{ this.research[key].title}} -->
          <b-col id="card" class="col-sm-6 col-md-4 col-12" v-for="(labs, key) in this.labs">
            <InfoCard :item="this.labs[key]" />
          </b-col>
        </b-row>
      </b-tab>
      <b-tab title="People">
        <!-- <b-card-text>Tab contents 2</b-card-text> -->
        <b-row>
          <!-- {{ this.research[key].title}} -->
          <b-col id="card" class="col-sm-6 col-12" v-for="(people, key) in this.people">
            <InfoCard :item="this.people[key]" />
          </b-col>
        </b-row>
      </b-tab>
    </b-tabs>
  </b-card>

</template>

<style>
.card{
  margin-bottom: 10px;
}
</style>
