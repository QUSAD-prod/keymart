<script setup>
import { ref, computed } from 'vue'
import { cartItems, cartTotal, setQty, removeFromCart, clearCart } from '@/cart'
import { getProduct } from '@/data/products'

const ordered = ref(false)
const rows = computed(() => cartItems.map(item => ({ ...getProduct(item.id), qty: item.qty })))

function checkout() {
  clearCart()
  ordered.value = true
}
</script>

<template>
  <main class="cart_page">
    <div class="container">
      <h1 class="section_title">КОРЗИНА</h1>

      <div v-if="ordered" class="cart_success">
        <p class="cart_success_title">Заказ оформлен!</p>
        <p class="cart_success_text">Ключи и коды придут на почту в течение нескольких минут. История заказов — в профиле.</p>
        <RouterLink class="secondary_button" to="/catalog">Вернуться в каталог</RouterLink>
      </div>

      <template v-else-if="rows.length">
        <ul class="cart_list">
          <li v-for="row in rows" :key="row.id" class="cart_row">
            <RouterLink class="cart_row_image" :to="`/product/${row.id}`">
              <img :src="row.image" :alt="row.title">
            </RouterLink>
            <div class="cart_row_info">
              <RouterLink class="cart_row_title" :to="`/product/${row.id}`">{{ row.title }}</RouterLink>
              <button class="cart_remove" @click="removeFromCart(row.id)">Удалить</button>
            </div>
            <div class="cart_qty">
              <button class="cart_qty_button" @click="setQty(row.id, row.qty - 1)">−</button>
              <span class="cart_qty_value">{{ row.qty }}</span>
              <button class="cart_qty_button" @click="setQty(row.id, row.qty + 1)">+</button>
            </div>
            <div class="cart_row_price">{{ row.price * row.qty }} Руб.</div>
          </li>
        </ul>

        <div class="cart_summary">
          <div class="cart_total">Итого: <span class="cart_total_value">{{ cartTotal }} Руб.</span></div>
          <button class="dark_button" @click="checkout">Оформить заказ</button>
        </div>
      </template>

      <div v-else class="cart_empty">
        <p class="cart_empty_text">Корзина пуста — загляните в каталог, там много интересного.</p>
        <RouterLink class="secondary_button" to="/catalog">Перейти в каталог</RouterLink>
      </div>
    </div>
  </main>
</template>

<style scoped lang="less">
.cart_page {
  .section-padding(@header-height + 48px; 72px);
}

.cart_list {
  .flex-column(20px);
  margin-top: 40px;
}

.cart_row {
  .flex-center(24px);
  padding: 20px 24px;
  border: 1px solid @black-10;
  border-radius: @radius-lg;
}

.cart_row_image {
  flex-shrink: 0;
  width: 96px;
  height: 96px;
  overflow: hidden;
  border-radius: @radius-md;
  background-color: @light;
}

.cart_row_image img {
  .cover-image();
}

.cart_row_info {
  .flex-column(8px);
  align-items: flex-start;
  flex-grow: 1;
}

.cart_row_title {
  .bold-text(@font-size-md);
  line-height: @line-height-base;

  &:hover {
    color: @black-60;
  }
}

.cart_remove {
  .ghost-button();
  font-size: @font-size-xs;
  color: @black-60;

  &:hover {
    color: @black;
  }
}

.cart_qty {
  .flex-center(12px);
}

.cart_qty_button {
  .ghost-button();
  width: 32px;
  height: 32px;
  border: 1px solid @black-10;
  border-radius: @radius-sm;

  &:hover {
    border-color: @black;
  }
}

.cart_qty_value {
  width: 24px;
  text-align: center;
  font-weight: @font-weight-medium;
}

.cart_row_price {
  width: 140px;
  text-align: right;
  .bold-text(@font-size-lg);
}

.cart_summary {
  .flex-between();
  margin-top: 32px;
}

.cart_total {
  font-size: @font-size-md;
  color: @black-60;
}

.cart_total_value {
  margin-left: 8px;
  .bold-text(@font-size-logo);
  color: @black;
}

.cart_empty,
.cart_success {
  margin-top: 40px;
}

.cart_success_title {
  .bold-text(@font-size-lg);
}

.cart_success_text,
.cart_empty_text {
  margin-top: 8px;
  .muted-text(@black-60);
}

.cart_empty .secondary_button,
.cart_success .secondary_button {
  margin: 32px 0 0;
}
</style>
