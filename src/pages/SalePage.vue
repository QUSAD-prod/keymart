<script setup>
import ProductsGrid from '@/components/ProductsGrid.vue'
import { allProducts } from '@/data/products'

const saleProducts = allProducts.filter(product => product.oldPrice)
</script>

<template>
  <main class="sale_page">
    <div class="container">
      <h1 class="section_title">СКИДКИ</h1>
      <p class="sale_note">Товары со скидкой — успейте забрать по выгодной цене.</p>

      <ProductsGrid :products="saleProducts" />
    </div>
  </main>
</template>

<style scoped lang="less">
.sale_page {
  .section-padding(@header-height + 48px; 72px);
}

.sale_note {
  margin-top: 16px;
  .muted-text(@black-60);
}
</style>
