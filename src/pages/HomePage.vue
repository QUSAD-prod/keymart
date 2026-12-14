<script setup>
import ProductsSection from '@/components/ProductsSection.vue'
import ReviewsSection from '@/components/ReviewsSection.vue'
import { newProducts, bestsellers } from '@/data/products'
import { platforms } from '@/data/platforms'
</script>

<template>
  <div class="first_screen">
    <div class="promo">
      <div class="container">
        <h1 class="promo_title">ТВОЙ ЛЮБИМЫЙ МАГАЗИН ЦИФРОВЫХ ТОВАРОВ</h1>
        <p class="promo_text">
          На нашей площадке вы найдете не только ключи к своим любимым играм, но и аккаунты и карты оплаты
          для других цифровых товаров (Spotify, ChatGPT, Claude, Apple)
        </p>

        <a class="primary_button" href="#new">Смотреть товары</a>

        <ul class="achievements">
          <li class="achievement">
            <div class="achievement_value">500+</div>
            <div class="achievement_label">Игр доступно</div>
          </li>
          <li class="achievement">
            <div class="achievement_value">10,000+</div>
            <div class="achievement_label">Цифровых товаров продано</div>
          </li>
          <li class="achievement">
            <div class="achievement_value">50,000+</div>
            <div class="achievement_label">Довольных покупателей</div>
          </li>
        </ul>
      </div>
    </div>

    <div class="platforms" id="platforms">
      <ul class="container platforms_list">
        <li v-for="platform in platforms" :key="platform.name">
          <a class="platform" href="#">
            <img :src="platform.logo" alt="" width="48" height="48">
            <span class="platform_name">{{ platform.name }}</span>
          </a>
        </li>
      </ul>
    </div>
  </div>

  <main>
    <ProductsSection id="new" title="НОВИНКИ" :products="newProducts" />
    <ProductsSection id="bestsellers" title="БЕСТСЕЛЛЕРЫ" :products="bestsellers" />
    <ReviewsSection />
  </main>
</template>

<style scoped lang="less">
/* Первый экран: баннер + платформы на всю высоту окна */

.first_screen {
  .flex-column(0);
  min-height: 100vh;
  padding-top: @header-height;
}

/* Баннер */

.promo {
  flex-grow: 1;
  .flex-center(0);
  padding: 24px 0 72px;
  .dark-section();
  background-image: linear-gradient(to right, @black 6%, fade(@black, 0%) 65%), url("/assets/hero_background.jpg");
  .background-cover();
}

.promo_title {
  width: 715px;
  .brand-title(@font-size-promo);
  line-height: @font-size-promo;
}

.promo_text {
  width: 480px;
  margin-top: 29px;
  .muted-text();
}

.primary_button {
  margin-top: 36px;
}

.achievements {
  .flex(32px);
  margin-top: 48px;
}

/* вертикальная линия перед второй и третьей цифрой */

.achievement + .achievement {
  padding-left: 32px;
  border-left: 2px solid @white-25;
}

.achievement_value {
  margin-bottom: -2px;
  .bold-text(@font-size-stat);
}

.achievement_label {
  .muted-text();
}

/* Платформы */

.platforms {
  .dark-section();
}

.platforms_list {
  .flex-between();
  height: 122px;
}

.platform {
  .flex-center(10px);
  .hover-fade();
}

.platform_name {
  .brand-title(@font-size-lg);
  text-transform: uppercase;
}
</style>
