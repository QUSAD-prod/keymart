<template>
  <main class="not_found_page">
    <div class="container">
      <h1 class="not_found_code">404</h1>
      <p class="not_found_text">Такой страницы нет — возможно, ссылка устарела.</p>
      <RouterLink class="dark_button" to="/">На главную</RouterLink>
    </div>
  </main>
</template>

<style scoped lang="less">
.not_found_page {
  .section-padding(@header-height + 96px; 96px);
  text-align: center;
}

.not_found_code {
  .brand-title(96px);
  line-height: 96px;
}

.not_found_text {
  margin-top: 16px;
  .muted-text(@black-60);
}

.dark_button {
  margin: 40px auto 0;
}
</style>
