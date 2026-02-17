<template>
  <div class="app-layout">
    <AppHeader class="app-layout__header" />
    <div class="app-layout__content">
      <slot />
    </div>
    <AppFooter class="app-layout__footer" />
  </div>
</template>

<style lang="scss">
html, body, #__nuxt {
  height: 100%;
  margin: 0;
}

.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  &__header,
  &__footer {
    flex: 0 0 auto;
  }

  &__content {
    flex: 1 1 auto;
    padding: 100px 60px;
    box-sizing: border-box;
  }
}

@media (max-width: 768px) {
    .app-layout__content {
      padding: 0 20px;
      padding-top: 20px;
      padding-bottom: 40px;
    }
}
</style>
