<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { infoPages } from '@/data/infoPages'

const route = useRoute()
const page = computed(() => infoPages[route.params.slug])
</script>

<template>
  <main class="info_page">
    <div class="container">
      <template v-if="page">
        <h1 class="section_title">{{ page.title }}</h1>
        <div class="info_blocks">
          <section v-for="(block, index) in page.blocks" :key="index" class="info_block">
            <h2 v-if="block.heading" class="info_heading">{{ block.heading }}</h2>
            <p class="info_text">{{ block.text }}</p>
          </section>
        </div>
      </template>

      <template v-else>
        <h1 class="section_title">СТРАНИЦА НЕ НАЙДЕНА</h1>
        <RouterLink class="secondary_button info_back" to="/">На главную</RouterLink>
      </template>
    </div>
  </main>
</template>

<style scoped lang="less">
.info_page {
  .section-padding(@header-height + 48px; 72px);
}

.info_blocks {
  .flex-column(32px);
  width: 760px;
  margin-top: 40px;
}

.info_heading {
  .bold-text(@font-size-lg);
}

.info_text {
  .muted-text(@black-60);
}

.info_heading + .info_text {
  margin-top: 8px;
}

.info_back {
  margin-top: 40px;
}
</style>
