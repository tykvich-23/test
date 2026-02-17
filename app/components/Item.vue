<template>
  <NuxtLink class="item" to="#">
    <div class="item__image">
      <img :src="item.image" alt="image" />
    </div>
    <div class="item__price">
      <span class="item__price__full">
        {{ price }}
      </span>
      <span class="item__price__x2">
        {{ x2Price }}
      </span>
    </div>
    <div class="item__name">{{ item.name }}</div>
    <div class="item__fav">
      <img src="~/assets/images/fav.svg" alt="heart" />
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Product } from "~/pages/catalog.vue";

const props = defineProps<{ item: Product }>();

const price = computed(() => props.item.price.toLocaleString("ru-RU") + " ₽");
const x2Price = computed(
  () => Math.ceil(props.item.price / 2).toLocaleString("ru-RU") + " ₽ x 2",
);
</script>

<style lang="scss" scoped>
.item {
  position: relative;
  width: 290px;
  min-height: 256px;
  &__image {
    img {
      width: 100%;
    }
  }

  &__price {
    display: flex;
    align-items: center;
    gap: 10px;

    &__full {
      font-size: 24px;
      font-weight: 500;
      line-height: 140%;
    }

    &__x2 {
      font-size: 14px;
      font-weight: 500;
      line-height: 100%;
      letter-spacing: -5%;
      color: #fff;
      background-color: #000;
      padding: 4px;
    }
  }

  &__name {
    font-size: 16px;
    font-weight: 400;
    line-height: 140%;
  }

  &__fav {
    position: absolute;
    top: 10px;
    right: 10px;
  }
}

@media (max-width: 768px) {
  .item {
    width: 150px;
    min-height: 172px;

    &__price {
      flex-direction: column;
      align-items: flex-start;
    }

    &__fav {
      top: 4px;
      right: 4px;

      img {
        width: 16px;
        height: 14.5px;
      }
    }
  }
}
</style>
