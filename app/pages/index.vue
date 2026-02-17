<template>
  <div class="page-content">
    <div class="page-content__welcome">
      <h1 class="page-content__title">ТЕСТОВОЕ ЗАДАНИЕ</h1>
      <NuxtLink class="page-content__cta" to="/catalog">В каталог</NuxtLink>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.page-content {
  min-height: 100vh;
}

.page-content__welcome {
  height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.page-content__title {
  font-size: 64px;
  font-weight: 500;
  letter-spacing: 0%;
  margin: 0; 
}

.page-content__cta {
  display: block;
  width: 124px;
  height: 40px;
  background-color: #FF0000;
  color: #fff;
  border: none;
  cursor: pointer;
  padding: 10px 28px;
  font-size: 14px;
  text-align: center;
  line-height: 20px;
  text-decoration: none;
  margin-top: 16px;
}

@media (max-width: 768px) {
  .page-content__title {
    font-size: 26px;
  }
}
</style>
