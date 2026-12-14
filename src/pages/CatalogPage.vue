<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ProductsGrid from '@/components/ProductsGrid.vue'
import { allProducts, categories } from '@/data/products'
import { platforms } from '@/data/platforms'

const route = useRoute()

const filtered = computed(() =>
  allProducts.filter(product =>
    (!route.params.category || product.category === route.params.category) &&
    (!route.query.platform || product.platform === route.query.platform)
  )
)
</script>

<template>
  <main class="catalog_page">
    <div class="container">
      <h1 class="section_title">КАТАЛОГ</h1>

      <ul class="category_tabs">
        <li>
          <RouterLink class="category_tab" :class="{ category_tab_active: !route.params.category }"
            :to="{ path: '/catalog', query: route.query }">Все</RouterLink>
        </li>
        <li v-for="category in categories" :key="category.id">
          <RouterLink class="category_tab" :class="{ category_tab_active: route.params.category === category.id }"
            :to="{ path: `/catalog/${category.id}`, query: route.query }">{{ category.name }}</RouterLink>
        </li>
      </ul>

      <ul class="platform_filters">
        <li>
          <RouterLink class="platform_filter" :class="{ platform_filter_active: !route.query.platform }"
            :to="{ query: {} }">Все платформы</RouterLink>
        </li>
        <li v-for="platform in platforms" :key="platform.id">
          <RouterLink class="platform_filter" :class="{ platform_filter_active: route.query.platform === platform.id }"
            :to="{ query: { platform: platform.id } }">{{ platform.name }}</RouterLink>
        </li>
      </ul>

      <ProductsGrid v-if="filtered.length" :products="filtered" />
      <p v-else class="catalog_empty">Товаров не найдено — попробуйте другую категорию или платформу.</p>
    </div>
  </main>
</template>

<style scoped lang="less">
.catalog_page {
  .section-padding(@header-height + 48px; 72px);
}

.category_tabs {
  .flex(12px);
  margin-top: 40px;
}

.category_tab {
  display: block;
  padding: 10px 24px;
  border: 1px solid @black-10;
  border-radius: @radius-pill;
  font-weight: @font-weight-medium;

  &:hover {
    border-color: @black;
  }
}

.category_tab_active {
  border-color: @black;
  background-color: @black;
  color: @white;
}

.platform_filters {
  .flex(8px);
  margin-top: 20px;
}

.platform_filter {
  display: block;
  padding: 8px 16px;
  border-radius: @radius-pill;
  font-size: @font-size-xs;
  color: @black-60;

  &:hover {
    color: @black;
  }
}

.platform_filter_active {
  background-color: @light;
  color: @black;
  font-weight: @font-weight-medium;
}

.catalog_empty {
  margin-top: 56px;
  color: @black-60;
}
</style>
