<script setup>
import { orders } from '@/data/orders'

const user = { name: 'Дмитрий О.', email: 'dmitry@example.com', initial: 'Д' }
</script>

<template>
  <main class="profile_page">
    <div class="container">
      <h1 class="section_title">ПРОФИЛЬ</h1>

      <div class="user_card">
        <div class="user_avatar">{{ user.initial }}</div>
        <div>
          <div class="user_name">{{ user.name }}</div>
          <div class="user_email">{{ user.email }}</div>
        </div>
        <div class="user_verified">
          <img src="/assets/icons/verify_icon.svg" alt="" width="24" height="24">
          Проверенный покупатель
        </div>
      </div>

      <h2 class="orders_title" id="orders">ИСТОРИЯ ЗАКАЗОВ</h2>
      <ul class="orders_list">
        <li v-for="order in orders" :key="order.id" class="order_row">
          <div class="order_id">{{ order.id }}</div>
          <div class="order_date">{{ order.date }}</div>
          <div class="order_items">{{ order.items.join(', ') }}</div>
          <div class="order_total">{{ order.total }} Руб.</div>
          <div class="order_status">{{ order.status }}</div>
        </li>
      </ul>
    </div>
  </main>
</template>

<style scoped lang="less">
.profile_page {
  .section-padding(@header-height + 48px; 72px);
}

.user_card {
  .flex-center(24px);
  margin-top: 40px;
  padding: 28px 32px;
  border: 1px solid @black-10;
  border-radius: @radius-lg;
}

.user_avatar {
  .flex-center(0);
  justify-content: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background-color: @black;
  color: @white;
  .brand-title(@font-size-logo);
}

.user_name {
  .bold-text(@font-size-lg);
}

.user_email {
  margin-top: 4px;
  font-size: @font-size-xs;
  color: @black-60;
}

.user_verified {
  .flex-center(8px);
  margin-left: auto;
  font-size: @font-size-xs;
  color: @black-60;
}

.orders_title {
  margin-top: 56px;
  .brand-title(@font-size-logo);
}

.orders_list {
  .flex-column(16px);
  margin-top: 32px;
}

.order_row {
  .flex-center(24px);
  padding: 20px 24px;
  border: 1px solid @black-10;
  border-radius: @radius-md;
}

.order_id {
  width: 100px;
  font-weight: @font-weight-bold;
}

.order_date {
  width: 100px;
  font-size: @font-size-xs;
  color: @black-60;
}

.order_items {
  flex-grow: 1;
}

.order_total {
  width: 120px;
  text-align: right;
  .bold-text(@font-size-md);
}

.order_status {
  padding: 6px 16px;
  border-radius: @radius-pill;
  background-color: @light;
  font-size: @font-size-xs;
}
</style>
