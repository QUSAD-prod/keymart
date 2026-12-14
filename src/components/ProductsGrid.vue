<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  products: { type: Array, required: true }
})
</script>

<template>
  <ul class="products_grid">
    <ProductCard v-for="product in products" :key="product.id" :product="product" />
  </ul>
</template>

<style scoped lang="less">
.products_grid {
  display: flex;
  flex-wrap: wrap;
  gap: 28px 20px;
  margin-top: 56px;
}
</style>
