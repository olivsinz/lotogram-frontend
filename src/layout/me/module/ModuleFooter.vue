<template>
  <div
    class="me-module-footer z-20 sticky bottom-0 bg-white dark:bg-dark-900 border-t border-gray-200 mt-6 py-6">
    <div class="flex">
      <div class="flex-1">
        <slot></slot>
      </div>
      <div class="w-auto">
        <slot></slot>
      </div>
    </div>
  </div>
</template>