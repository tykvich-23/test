<template>
  <div class="page-content">
    <h1 class="page-content__title">КАТАЛОГ</h1>
    <div class="page-content__catalog">
      <Item v-for="item in products" :key="item.id" :item />
    </div>
    <button
      class="page-content__button"
      @click="updateProducts"
      v-if="canUpdate && !isLoading && !isError"
    >
      Показать еще
    </button>
    <div class="page-content__loading" v-if="isLoading">Загрузка...</div>
    <div class="page-content__error" v-if="isError">
      <p>Произошла ошибка, попробуйте позже</p>
      <button class="page-content__button" @click="updateProducts">
        Повторить
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const { api } = useRuntimeConfig().public || "";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface Settings {
  total: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}

type Response = Settings & { products: Product[] };

const settings = reactive<Settings>({
  total: 0,
  totalPages: 0,
  currentPage: 0,
  limit: 0,
});

const products = ref<Product[]>([]);

const updateSettings = (data: Response) => {
  settings.total = data.total || 0;
  settings.totalPages = data.totalPages || 0;
  settings.currentPage = data.currentPage || 0;
  settings.limit = data.limit || 0;
};

try {
  const { data, error } = await useFetch<Response>(
    `${api}/products?page=${settings.currentPage}`,
  );
  if (error.value) throw error.value;
  if (data.value) {
    updateSettings(data.value);
    products.value = data.value.products || [];
  }
} catch (error) {
  console.error(error);
}

const canUpdate = computed(() => settings.currentPage < settings.totalPages);
const isLoading = ref(false);
const isError = ref(false);
const updateProducts = async () => {
  isLoading.value = true;
  isError.value = false;
  try {
    const data = await $fetch<Response>(
      `${api}/products?page=${settings.currentPage + 1}`,
    );
    if (data) {
      updateSettings(data);
      data.products.forEach((product) => products.value.push(product));
    }
  } catch (error) {
    isError.value = true;
  } finally {
    isLoading.value = false;
  }
};
</script>

<style lang="scss" scoped>
.page-content {
  min-height: 100vh;
}

.page-content__title {
  font-size: 42px;
  font-weight: 500;
  letter-spacing: 0%;
  margin: 0;
  margin-bottom: 110px;
  text-align: center;
}

.page-content__catalog {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 40px;
  margin-bottom: 110px;
}

.page-content__button {
  display: block;
  margin: 0 auto;
  padding: 10px 24px;
  border: 1px solid #000;
  background-color: #fff;
  color: #000;
  font-size: 14px;
  cursor: pointer;
}

.page-content__loading {
  text-align: center;
}

.page-content__error {
  display: flex;
  flex-direction: column;
  align-items: center;

  p {
    font-size: 14px;
    margin-bottom: 30px;
  }
}

@media (max-width: 768px) {
  .page-content__title {
    font-size: 24px;
  }
}
</style>
