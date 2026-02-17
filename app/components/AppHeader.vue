<template>
  <header>
    <div class="logo"></div>
    <div class="spacer"></div>
    <nav>
      <ul>
        <li><NuxtLink to="#">Мужчинам</NuxtLink></li>
        <li><NuxtLink to="#">Женщинам</NuxtLink></li>
        <li><NuxtLink to="#">Каталог</NuxtLink></li>
        <li><NuxtLink to="#">Доставка</NuxtLink></li>
        <li><NuxtLink to="#">Блог</NuxtLink></li>
        <li><NuxtLink to="#">О нас</NuxtLink></li>
      </ul>
    </nav>
    <div class="spacer"></div>
    <div class="burger">
              <span></span>
      <span></span>
      <span></span>
    </div>
  </header>
</template>

<style lang="scss" scoped>
header {
  display: flex;
  justify-content: space-between;
  padding: 19px 60px;
  gap: 1rem;

  .logo {
    width: 42px;
    height: 42px;
    background-color: red;
    flex: 0 0 auto;
  }

  nav {
    flex: 0 0 auto;
    background-color: #f5f5f5;
    padding: 10px 24px;

    ul {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 100%;
      gap: 40px;
      margin: 0;
      padding: 0;

      li {
        list-style: none;
        font-size: 14px;
      }
    }
  }

  .burger {
    display: none;
  }

  .spacer {
    flex: 1 1 auto;
  }
}

@media (max-width: 768px) {
  header {
    padding: 16px 20px;

    nav {
      display: none;
    }

    .burger {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 3px;
      cursor: pointer;
      width: 40px;
      height: 40px;
      background-color: #F5F5F5;

      span {
        display: block;
        width: 17px;
        height: 2px;
        background-color: #000;
      }
    }
  }
}
</style>
