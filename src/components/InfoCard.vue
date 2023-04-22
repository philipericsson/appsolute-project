<script setup>
defineProps({
    research: {
        type:Object
    }
//   title: {
//     type: String,
//     required: true
//   },
//   description: {
//     type: String,
//     required: true
//   },
//   img: {
//     type: String,
//     required: true
//   }
})
</script>

<script>
export default {
  data() {
    return {
      color: "",
    }
  }

}
</script>

<template>
<div>
    <!-- <b-card img-src="https://placekitten.com/300/300" img-alt="Card image" img-left class="mb-3">
        <b-card-body :title ="research.title">
            <b-card-text>
                {{ research.description }}
            </b-card-text>
        </b-card-body>

    </b-card> -->
  <b-card no-body class="overflow-hidden" style="max-width: 540px;">
    <b-row no-gutters>
      <b-col cols="4">
        <b-card-img src="https://picsum.photos/400/400/?image=20" alt="Image" class="rounded-0"></b-card-img>
      </b-col>
      <b-col cols="8">
        <b-card-body :title ="research.title">
          <b-card-text>
            {{ research.description }}
          </b-card-text>
        </b-card-body>
      </b-col>
    </b-row>
  </b-card>
</div>
</template>
