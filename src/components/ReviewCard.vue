<script setup>
import StarRating from './StarRating.vue'

defineProps({
  review: { type: Object, required: true }
})
</script>

<template>
  <div class="review_card">
    <div class="review_stars">
      <StarRating :rating="5" />
    </div>
    <div class="review_author">
      <span class="review_name">{{ review.name }}</span>
      <img src="/assets/icons/verify_icon.svg" alt="Проверенный покупатель" width="24" height="24">
    </div>
    <p class="review_text">{{ review.text }}</p>
  </div>
</template>

<style scoped lang="less">
.review_card {
  flex-shrink: 0;
  width: @review-card-width;
  min-height: 240px;
  padding: 28px 32px;
  border: 1px solid @black-10;
  border-radius: @radius-lg;
}

.review_stars {
  .stars();
}

.review_author {
  .flex-center(4px);
  margin-top: 14px;
}

.review_name {
  .bold-text(@font-size-md);
  line-height: @line-height-base;
}

.review_text {
  width: 334px;
  margin-top: 12px;
  .muted-text(@black-60);
}
</style>
