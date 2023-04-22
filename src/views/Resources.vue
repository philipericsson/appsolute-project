<script setup>
import InfoCard from '@/components/InfoCard.vue'
</script>

<template>

<b-card no-body>
    <b-tabs card>
      <b-tab title="Research" active>
        <!-- <b-card-text>Tab contents 1</b-card-text> -->
        <b-row>
          <!-- {{ this.research[key].title}} -->
          <b-col class="col-sm-4 col-6" v-for="(research, key) in this.research">
            <InfoCard :research="this.research[key]" />
          </b-col>
        </b-row>
      </b-tab>
      <b-tab title="People">
        <b-card-text>Tab contents 2</b-card-text>
      </b-tab>
    </b-tabs>
  </b-card>

</template>
<!-- <script>
  import Tab from './Tab.vue'
  import Tabs from './Tabs.vue'
  export default {
    components: {
      Tab,
      Tabs
    }
  }
</script> -->
