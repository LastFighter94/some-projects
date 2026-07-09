<template>
  <div class="ser-breadcrumbs">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.ser-breadcrumbs {
  display: flex;
  align-items: center;
  min-height: 49px;
  padding: 4px 16px;
  border-bottom: 1px solid $grey-4;
}
</style>
