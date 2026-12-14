<script setup>
import ProductsGrid from './ProductsGrid.vue'

defineProps({
  title: { type: String, required: true },
  products: { type: Array, required: true }
})
</script>

<template>
  <section class="products_section">
    <div class="container">
      <h2 class="section_title">{{ title }}</h2>

      <ProductsGrid :products="products" />

      <RouterLink class="secondary_button" to="/catalog">Смотреть все</RouterLink>
    </div>
  </section>
</template>

<style scoped lang="less">
.products_section {
  .section-padding(64px);
}

.secondary_button {
  margin: 48px auto 0;
}
</style>
