<template>
  <footer class="site-footer">
    <div class="site-footer__content">
      <div class="site-footer__column">
        <a class="site-footer__link site-footer__link--muted" href="#">Каталог</a>
        <a class="site-footer__link" href="#">Все бренды</a>
        <a class="site-footer__link" href="#">Nike</a>
        <a class="site-footer__link" href="#">Adidas</a>
        <a class="site-footer__link" href="#">Puma</a>
        <a class="site-footer__link" href="#">New Balance</a>
      </div>

      <div class="site-footer__column">
        <a class="site-footer__link site-footer__link--muted" href="#">Помощь</a>
        <a class="site-footer__link" href="#">Доставка</a>
        <a class="site-footer__link" href="#">Заказ и оплата</a>
        <a class="site-footer__link" href="#">Обмен и возврат</a>
        <a class="site-footer__link" href="#">F.A.Q.</a>
      </div>

      <div class="site-footer__column">
        <a class="site-footer__link site-footer__link--muted" href="#">Информация</a>
        <a class="site-footer__link" href="#">Преимущества</a>
        <a class="site-footer__link" href="#">Гарантия и безопасность</a>
        <a class="site-footer__link" href="#">Индивидуальный заказ</a>
        <a class="site-footer__link" href="#">Акции</a>
      </div>

      <div class="site-footer__column">
        <a class="site-footer__link site-footer__link--muted" href="#">Компания</a>
        <a class="site-footer__link" href="#">О нас</a>
        <a class="site-footer__link" href="#">Блог</a>
        <a class="site-footer__link" href="#">Отзывы</a>
        <a class="site-footer__link" href="#">Контакты</a>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.site-footer {
  background-color: #000;
  padding: 100px 60px;
  color: #fff;

  &__content {
    display: flex;
    justify-content: space-between;
    gap: 24px;
  }

  &__column {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin: 0;
  }

  &__link {
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: 0;
    color: #fff;
    text-decoration: none;

    &:hover,
    &:focus {
      text-decoration: underline;
    }
  }

  /* модификатор для первого/заголовочного пункта колонки */
  &__link--muted {
    color: #6f6f6f;
  }
}

/* адаптив */
@media (max-width: 768px) {
  .site-footer {
    padding: 60px 20px;

    &__content {
      flex-direction: column;
      align-items: flex-start;
      gap: 60px;
    }

    &__column {
      width: 100%;
      margin: 0;
    }
  }
}
</style>
