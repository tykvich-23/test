<template>
    <footer>
        <div class="footer-content">
                    <div class="column">
            <a href="#">Каталог</a>
            <a href="#">Все бренды</a>
            <a href="#">Nike</a>
            <a href="#">Adidas</a>
            <a href="#">Puma</a>
            <a href="#">New Balance</a>
        </div>
                <div class="column">
            <a href="#">Помощь</a>
            <a href="#">Доставка</a>
            <a href="#">Заказ и оплата</a>
            <a href="#">Обмен и возврат</a>
            <a href="#">F.A.Q.</a>
        </div>
                        <div class="column">
            <a href="#">Информация</a>
            <a href="#">Преимущества</a>
            <a href="#">Гарантия и безопасность</a>
            <a href="#">Индивидуальный заказ</a>
            <a href="#">Акции</a>
        </div>
                        <div class="column">
            <a href="#">Коспания</a>
            <a href="#">О нас</a>
            <a href="#">Блог</a>
            <a href="#">Отзывы</a>
            <a href="#">Конакты</a>
        </div>
        </div>

    </footer>
</template>

<style lang="scss" scoped>
footer {
    background-color: #000;
    padding: 100px 60px;

    .footer-content {
        display: flex;
        justify-content: space-between;

            .column {
        display: flex;
        flex-direction: column;
        gap: 14px;
        margin: 0 auto;
        color: #fff;

        a {
            font-size: 14px;
            font-weight: 400;
            line-height: 20px;
            letter-spacing: 0%;
        }

        a:first-child {
            color: #6F6F6F;
        }
    }
    }   


    }

    @media (max-width: 768px) {
        footer {
            padding: 60px 20px;

            .footer-content {
                flex-direction: column;
                align-items: start;
                gap: 60px;

                .column {
                    margin: 0;
                }
            }
        }
    }
</style>