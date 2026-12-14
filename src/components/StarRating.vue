<script setup>
import { computed } from 'vue'

const props = defineProps({
  rating: { type: Number, required: true }
})

const fullStars = computed(() => Math.floor(props.rating))
const hasHalf = computed(() => props.rating % 1 !== 0)
</script>

<template>
  <img v-for="n in fullStars" :key="n" src="/assets/icons/star_icon.svg" alt="" width="22" height="21">
  <img v-if="hasHalf" class="product_star_half" src="/assets/icons/part_star_icon.svg" alt="" width="11" height="21">
</template>

<style scoped lang="less">
img {
  .star-size(22px);
}

.product_star_half {
  .star-size(11px);
}
</style>
