<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import StarRating from '@/components/StarRating.vue'
import { getProduct } from '@/data/products'
import { getPlatform } from '@/data/platforms'
import { addToCart } from '@/cart'

const route = useRoute()
const product = computed(() => getProduct(route.params.id))
const added = ref(false)

function buy() {
  addToCart(product.value.id)
  added.value = true
}
</script>

<template>
  <main class="product_page">
    <div class="container">
      <RouterLink class="back_link" to="/catalog">← Назад в каталог</RouterLink>

      <div v-if="product" class="product_layout">
        <div class="product_image">
          <img :src="product.image" :alt="product.title">
        </div>

        <div class="product_info">
          <div class="product_platform">{{ getPlatform(product.platform)?.name }}</div>
          <h1 class="product_title">{{ product.title }}</h1>

          <div class="product_rating" :aria-label="`Рейтинг ${product.rating} из 5`">
            <span class="product_stars" aria-hidden="true">
              <StarRating :rating="product.rating" />
            </span>
            <span class="product_rating_value">{{ product.rating.toFixed(1) }}/5</span>
          </div>

          <div class="product_price">
            <span class="product_price_current">{{ product.price }} Руб.</span>
            <span v-if="product.oldPrice" class="product_price_old">{{ product.oldPrice }} Руб.</span>
          </div>

          <button class="dark_button" @click="buy">{{ added ? 'Добавлено в корзину' : 'В корзину' }}</button>

          <p class="product_description">{{ product.description }}</p>
          <RouterLink class="activation_link" to="/info/activation">Инструкция по активации</RouterLink>
        </div>
      </div>

      <p v-else class="product_missing">Товар не найден. <RouterLink to="/catalog">Вернуться в каталог</RouterLink></p>
    </div>
  </main>
</template>

<style scoped lang="less">
.product_page {
  .section-padding(@header-height + 32px; 72px);
}

.back_link {
  font-size: @font-size-xs;
  color: @black-60;

  &:hover {
    color: @black;
  }
}

.product_layout {
  .flex(56px);
  margin-top: 32px;
}

.product_image {
  flex-shrink: 0;
  width: 480px;
  height: 480px;
  overflow: hidden;
  border-radius: @radius-lg;
  background-color: @light;
}

.product_image img {
  .cover-image();
}

.product_platform {
  font-size: @font-size-xs;
  font-weight: @font-weight-medium;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: @black-60;
}

.product_title {
  margin-top: 12px;
  .brand-title(@font-size-stat);
  line-height: @font-size-stat + 4px;
}

.product_rating {
  .flex-center(6px);
  margin-top: 16px;
}

.product_stars {
  .stars();
}

.product_rating_value {
  font-size: @font-size-xs;
  color: @black-60;
}

.product_price {
  .flex(12px);
  align-items: baseline;
  margin-top: 24px;
}

.product_price_current {
  .bold-text(@font-size-logo);
}

.product_price_old {
  font-size: @font-size-md;
  color: @gray-muted;
  text-decoration: line-through;
}

.dark_button {
  margin-top: 32px;
}

.product_description {
  width: 480px;
  margin-top: 24px;
  .muted-text(@black-60);
}

.activation_link {
  display: inline-block;
  margin-top: 16px;
  font-size: @font-size-xs;
  color: @black-60;
  text-decoration: underline;

  &:hover {
    color: @black;
  }
}

.product_missing {
  margin-top: 32px;
  color: @black-60;

  a {
    text-decoration: underline;
  }
}
</style>
