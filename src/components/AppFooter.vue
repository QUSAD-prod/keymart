<script setup>
const columns = [
  {
    title: 'О нас',
    links: [
      { label: 'О площадке', to: '/info/about' },
      { label: 'Информация для покупателей', to: '/info/buyers' },
      { label: 'Информация для продавцов', to: '/info/sellers' },
      { label: 'Вакансии', to: '/info/jobs' }
    ]
  },
  {
    title: 'Поддержка',
    links: [
      { label: 'Поддержка', to: '/info/support' },
      { label: 'Инструкция по активации', to: '/info/activation' },
      { label: 'Политика конфиденциальности', to: '/info/privacy' },
      { label: 'Пользовательское соглашение', to: '/info/terms' }
    ]
  },
  {
    title: 'FAQ',
    wide: true,
    links: [
      { label: 'Аккаунт', to: '/profile' },
      { label: 'История заказов', to: '/profile#orders' },
      { label: 'Политика возвратов', to: '/info/refunds' },
      { label: 'Платежи', to: '/info/payments' }
    ]
  },
  {
    title: 'Ресурсы',
    links: [
      { label: 'Блог', to: '/info/blog' },
      { label: 'Скидки и промокоды', to: '/sale' }
    ]
  }
]
</script>

<template>
  <footer class="footer">
    <div class="container">

      <div class="footer_top">
        <div class="footer_brand">
          <RouterLink class="footer_logo" to="/">KEYMART</RouterLink>
          <p class="footer_slogan">Твой любимый магазин цифровых товаров</p>
        </div>

        <nav v-for="column in columns" :key="column.title" class="footer_column" :class="{ footer_column_faq: column.wide }">
          <h2 class="footer_title">{{ column.title }}</h2>
          <ul class="footer_links">
            <li v-for="link in column.links" :key="link.label">
              <RouterLink :to="link.to">{{ link.label }}</RouterLink>
            </li>
          </ul>
        </nav>
      </div>

      <div class="footer_bottom">
        <p class="footer_copyright">KEYMART © 2026, Все права защищены</p>
      </div>

    </div>
  </footer>
</template>

<style scoped lang="less">
.footer {
  .section-padding(32px; 24px);
  .dark-section();
}

.footer_top {
  .flex-between(flex-start);
}

.footer_brand {
  .flex-column(12px);
  align-items: flex-start;
}

.footer_logo {
  .brand-title(@font-size-logo);
}

.footer_slogan {
  width: 248px;
  font-size: @font-size-xs;
  .muted-text();
}

.footer_column {
  .flex-column(24px);
}

.footer_column_faq {
  min-width: 165px;
}

.footer_title {
  font-size: @font-size-base;
  font-weight: @font-weight-medium;
  line-height: @line-height-sm;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.footer_links {
  .flex-column(20px);
  line-height: @line-height-sm;
}

.footer_links a {
  color: @white-60;
  .hover-white();
}

.footer_bottom {
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid @white-20;
}

.footer_copyright {
  font-size: @font-size-xs;
  color: @white-60;
}
</style>
