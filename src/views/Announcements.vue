<script setup>
</script>

<template>
  <b-container fluid>
    <div class="accordion" role="tablist">

      <b-card no-body class="mb-1" v-for="(announ, key) in announcements" :key="key">
        <b-card-header header-tag="header" class="p-1 d-flex justify-content-between align-items-center" role="tab">
          <!-- <font-awesome-icon :icon="['fal', 'circle-info']" /> -->
          <b-button block v-b-toggle="key" style="background-color:#B31B1B; color: white;">{{ announ.title }}</b-button>
          <div class="pr-2">{{ announ.date }}</div>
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
