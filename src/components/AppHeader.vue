<script setup>
import { platforms } from '@/data/platforms'
import { cartCount } from '@/cart'
</script>

<template>
  <header class="header">
    <div class="container header_container">
      <RouterLink class="logo" to="/">KEYMART</RouterLink>

      <nav>
        <ul class="nav_list">
          <li class="dropdown">
            <button class="dropdown_btn">
              Каталог
              <img class="dropdown_icon" src="/assets/icons/selector_icon.svg" alt="" width="16" height="16">
            </button>
            <div class="dropdown_content">
              <ul class="dropdown_list">
                <li><RouterLink to="/catalog">Все товары</RouterLink></li>
                <li v-for="platform in platforms" :key="platform.id">
                  <RouterLink :to="{ path: '/catalog/games', query: { platform: platform.id } }">
                    {{ platform.name }}
                  </RouterLink>
                </li>
              </ul>
            </div>
          </li>
          <li><RouterLink to="/sale">Скидки</RouterLink></li>
          <li><RouterLink to="/#new">Новинки</RouterLink></li>
          <li><RouterLink to="/#platforms">Платформы</RouterLink></li>
        </ul>
      </nav>

      <form class="search" action="#">
        <img src="/assets/icons/search_icon.svg" alt="" width="24" height="24">
        <input class="search_input" type="search" name="query" placeholder="Поиск игр, ключей, аккаунтов...">
      </form>

      <div class="header_actions">
        <RouterLink class="icon_button" to="/cart">
          <img src="/assets/icons/cart_icon.svg" alt="Корзина" width="24" height="24">
          <span v-if="cartCount" class="cart_badge">{{ cartCount }}</span>
        </RouterLink>
        <RouterLink class="icon_button" to="/profile">
          <img src="/assets/icons/profile_icon.svg" alt="Профиль" width="24" height="24">
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<style scoped lang="less">
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: @z-header;
  background-color: @black;
  box-shadow: @shadow-header;
}

.header_container {
  .flex-center(40px);
  height: @header-height;
}

.logo {
  width: 167px;
  .brand-title(@font-size-logo);
  .gray-link();
}

.nav_list {
  .flex-center(24px);
}

.nav_list > li > a {
  .gray-link();
  white-space: nowrap;
}

/* Выпадающее меню «Каталог» */

.dropdown {
  position: relative;
}

.dropdown_btn {
  .flex-center(4px);
  .ghost-button();
  color: @gray-text;
}

.dropdown_content {
  display: none;
  position: absolute;
  top: 100%;
  left: -24px;
  padding-top: 16px;
  z-index: 1;
}

.dropdown_list {
  min-width: 200px;
  padding: 8px;
  border: 1px solid @white-10;
  border-radius: @radius-md;
  background-color: @dark;
  box-shadow: @shadow-dropdown;
}

.dropdown_list a {
  display: block;
  padding: 10px 16px;
  border-radius: @radius-sm;
  .gray-link();

  &:hover {
    background-color: @white-08;
  }
}

.dropdown:hover .dropdown_content {
  display: block;
}

.dropdown:hover .dropdown_btn {
  color: @white;
}

.dropdown:hover .dropdown_icon {
  transform: rotate(180deg);
}

/* Поиск и кнопки в шапке */

.search {
  flex-grow: 1;
  .flex-center(12px);
  padding: 12px 16px;
  border-radius: @radius-pill;
  background-color: @dark;
}

.search:hover {
  background-color: @dark-hover;
}

.search_input {
  width: 100%;
  border: none;
  outline: none;
  background-color: transparent;
  color: @gray-text;
}

.search_input::placeholder {
  color: @gray-text-60;
  opacity: 1;
}

.header_actions {
  .flex(14px);
}

.icon_button {
  position: relative;
  .ghost-button();
  .hover-fade();
}

.cart_badge {
  position: absolute;
  top: -6px;
  right: -8px;
  .flex-center(0);
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: @radius-pill;
  background-color: @white;
  color: @black;
  font-size: 12px;
  font-weight: @font-weight-bold;
}
</style>
