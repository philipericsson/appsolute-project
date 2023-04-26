<script setup>
</script>

<template>
  <b-container fluid>
    <div class="accordion" role="tablist">

      <b-card no-body class="mb-1" v-for="announ in announcements">
        <b-card-header header-tag="header" class="p-1" role="tab">
          <b-button block v-b-toggle.{{announ}} variant="info">{{ announ.title }}</b-button>
        </b-card-header>
        <b-collapse id="{{announ}}" visible="{{ announ.visible }}" accordion="my-accordion" role="tabpanel">
          <b-card-body>
            <b-card-text>{{ announ.content }}</b-card-text>
          </b-card-body>
        </b-collapse>
      </b-card>

    </div>
  </b-container>
</template>


<!-- <b-card no-body class="mb-1">
  <b-card-header header-tag="header" class="p-1" role="tab">
    <b-button block v-b-toggle.accordion-1 variant="info">Announcement 1</b-button>
  </b-card-header>
  <b-collapse id="accordion-1" visible accordion="my-accordion" role="tabpanel">
    <b-card-body>
      <b-card-text>I start opened because <code>visible</code> is <code>true</code></b-card-text>
      <b-card-text>{{ text }}</b-card-text>
    </b-card-body>
  </b-collapse>
</b-card>

<b-card no-body class="mb-1">
  <b-card-header header-tag="header" class="p-1" role="tab">
    <b-button block v-b-toggle.accordion-2 variant="info">Accordion 2</b-button>
  </b-card-header>
  <b-collapse id="accordion-2" accordion="my-accordion" role="tabpanel">
    <b-card-body>
      <b-card-text>{{ text }}</b-card-text>
    </b-card-body>
  </b-collapse>
</b-card>

<b-card no-body class="mb-1">
  <b-card-header header-tag="header" class="p-1" role="tab">
    <b-button block v-b-toggle.accordion-3 variant="info">Accordion 3</b-button>
  </b-card-header>
  <b-collapse id="accordion-3" accordion="my-accordion" role="tabpanel">
    <b-card-body>
      <b-card-text>{{ text }}</b-card-text>
    </b-card-body>
  </b-collapse>
</b-card> -->
