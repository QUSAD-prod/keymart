<script setup>
import ReviewCard from './ReviewCard.vue'
import { reviews } from '@/data/reviews'
</script>

<template>
  <div class="reviews" id="reviews">
    <div class="container">
      <h2 class="section_title">НАШИ ПОКУПАТЕЛИ</h2>

      <div class="reviews_track">
        <ReviewCard v-for="review in reviews" :key="review.name" :review="review" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.reviews {
  overflow: hidden;
  .section-padding(72px; 43px);
}

.reviews_track {
  .flex(20px);
  margin-top: 40px;
  animation: reviews_slide @slider-duration infinite;
  animation-timing-function: ease-in-out;
}

/* 9 карточек по 400px, на экране 3. Шаг — одна карточка: 400px + 20px = 420px.
   7 положений по 13% цикла: появление — до 2%, затухание — с 97% до 100%.
   Средние шаги 1–5 генерирует цикл, первый и последний — вручную. */

.slide-step(@i) when (@i < 6) {
  @from: @i * 13% + 3%;
  @to: @i * 13% + 13%;
  @{from}, @{to} {
    transform: translateX(-@review-step * @i);
    opacity: 1;
  }
  .slide-step(@i + 1);
}

@keyframes reviews_slide {
  0% {
    transform: translateX(0);
    opacity: 0;
  }
  2%, 13% {
    transform: translateX(0);
    opacity: 1;
  }
  .slide-step(1);
  81%, 97% {
    transform: translateX(-@review-step * 6);
    opacity: 1;
  }
  100% {
    transform: translateX(-@review-step * 6);
    opacity: 0;
  }
}
</style>
