<template>
  <header class="site-header">
    <div class="site-header__logo"></div>
    <div class="site-header__spacer"></div>

    <nav class="site-header__nav">
      <ul class="site-header__list">
        <li class="site-header__item"><NuxtLink class="site-header__link" to="#">Мужчинам</NuxtLink></li>
        <li class="site-header__item"><NuxtLink class="site-header__link" to="#">Женщинам</NuxtLink></li>
        <li class="site-header__item"><NuxtLink class="site-header__link" to="#">Каталог</NuxtLink></li>
        <li class="site-header__item"><NuxtLink class="site-header__link" to="#">Доставка</NuxtLink></li>
        <li class="site-header__item"><NuxtLink class="site-header__link" to="#">Блог</NuxtLink></li>
        <li class="site-header__item"><NuxtLink class="site-header__link" to="#">О нас</NuxtLink></li>
      </ul>
    </nav>

    <div class="site-header__spacer"></div>

    <div class="site-header__burger" role="button" aria-label="menu">
      <span class="site-header__burger-line"></span>
      <span class="site-header__burger-line"></span>
      <span class="site-header__burger-line"></span>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.site-header {
  display: flex;
  justify-content: space-between;
  padding: 19px 60px;
  gap: 1rem;

  &__logo {
    width: 42px;
    height: 42px;
    background-color: red;
    flex: 0 0 auto;
  }

  &__spacer {
    flex: 1 1 auto;
  }

  &__nav {
    flex: 0 0 auto;
    background-color: #f5f5f5;
    padding: 10px 24px;
  }

  &__list {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
    gap: 40px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    font-size: 14px;
  }

  &__link {
    text-decoration: none;
    color: inherit;
  }

  &__burger {
    display: none;
  }

  &__burger-line {
    display: block;
    width: 17px;
    height: 2px;
    background-color: #000;
  }
}

@media (max-width: 768px) {
  .site-header {
    padding: 16px 20px;

    &__nav {
      display: none;
    }

    &__burger {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 3px;
      cursor: pointer;
      width: 40px;
      height: 40px;
      background-color: #F5F5F5;
    }

    &__spacer {
      display: none;
    }
  }
}
</style>
