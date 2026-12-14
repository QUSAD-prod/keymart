<script setup>
import StarRating from './StarRating.vue'

defineProps({
  product: { type: Object, required: true }
})
</script>

<template>
  <li class="product_card">
    <RouterLink class="product_card_link" :to="`/product/${product.id}`">
      <div class="product_card_image">
        <img :src="product.image" :alt="product.title" width="295" height="298" loading="lazy" decoding="async">
      </div>
      <h3 class="product_card_title">{{ product.title }}</h3>
      <div class="product_card_rating" :aria-label="`Рейтинг ${product.rating} из 5`">
        <span class="product_card_stars" aria-hidden="true">
          <StarRating :rating="product.rating" />
        </span>
        <span class="product_card_rating_value">{{ product.rating.toFixed(1) }}/5</span>
      </div>
      <div class="product_card_price">
        <span class="product_card_price_current">{{ product.price }} Руб.</span>
        <span v-if="product.oldPrice" class="product_card_price_old">{{ product.oldPrice }} Руб.</span>
      </div>
    </RouterLink>
  </li>
</template>

<style scoped lang="less">
.product_card {
  width: @product-card-size;
}

.product_card_link {
  display: block;
}

.product_card_image {
  height: @product-card-size;
  overflow: hidden;
  border-radius: @radius-lg;
  background-color: @light;
}

.product_card_image img {
  .cover-image();
  transition: transform 0.4s;
}

.product_card_link:hover .product_card_image img {
  transform: scale(1.04);
}

.product_card_title {
  margin-top: 14px;
  .bold-text(@font-size-md);
  line-height: @line-height-base;
  .text-ellipsis();
}

.product_card_rating {
  .flex-center(6px);
  margin-top: 6px;
}

.product_card_stars {
  .stars();
}

.product_card_rating_value {
  font-size: @font-size-xs;
  color: @black-60;
}

.product_card_price {
  .flex(10px);
  align-items: baseline;
  margin-top: 6px;
}

.product_card_price_current {
  .bold-text(@font-size-lg);
}

.product_card_price_old {
  font-size: @font-size-md;
  color: @gray-muted;
  text-decoration: line-through;
}
</style>
