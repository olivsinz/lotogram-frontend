<template>
  <button
    :ref="id"
    type="button"
    class="relative inline-flex space-x-3 text-capitalize rounded-xl justify-center items-center border border-transparent text-xs font-medium disabled:bg-opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-0"
    :disabled="disabled || loading"
    :disabled-light="disabledLight || loading"
    :class="[
      {
        'px-3 h-8': size == 'sm',
        'px-4 h-10': size == 'md',
        'px-5 h-12': size == 'lg',
        'px-6.5 h-14': size == 'xl',
        '!rounded-full': rounded,
        'w-full': fulled,
        'lg:w-auto w-full': flexible,
        'md:w-auto w-full': smFlexible,
        'text-indigo-200 bg-indigo-400 opacity-60': disabled,
        'text-gray-700 bg-gray-100 hover:!bg-gray-100 cursor-not-allowed opacity-60':
          disabledLight,
      },
      color == 'primary' && type == 'light'
        ? 'text-white bg-' +
          theme.color.key +
          '-600 hover:bg-' +
          theme.color.key +
          '-700 focus:ring-indigo-500 shadow-lg'
        : '',
      color == 'primary' && type != 'light'
        ? 'text-' +
          theme.color.key +
          '-700 bg-' +
          theme.color.key +
          '-100 hover:bg-' +
          theme.color.key +
          '-200 focus:ring-' +
          theme.color.key +
          '-500 shadow-sm'
        : '',
      color == 'default' && type != 'light'
        ? 'bg-gray-100 text-white dark:text-black dark:bg-dark-700 hover:bg-gray-200 dark:hover:bg-dark-600 focus:ring-gray-50 dark:focus:ring-dark-800'
        : '',
      color == 'default' && type == 'light'
        ? 'bg-gray-100 text-gray-900 dark:text-dark-50 dark:bg-dark-700 hover:bg-gray-200 dark:hover:bg-dark-600 focus:ring-gray-50 dark:focus:ring-dark-800'
        : '',
      color == 'success' && type != 'light'
        ? 'bg-green-100 text-green-600 dark:bg-green-600 dark:text-green-100 hover:bg-green-200 focus:ring-green-50'
        : '',
      color == 'success' && type == 'light'
        ? 'bg-green-500 text-white dark:text-black dark:bg-green-600 hover:bg-green-600 focus:ring-green-500'
        : '',
      color == 'warning' && type != 'light'
        ? 'bg-orange-100 text-orange-600 dark:bg-orange-600 dark:text-orange-100 hover:bg-orange-200 dark:hover:bg-orange-500 focus:ring-orange-50'
        : '',
      color == 'warning' && type == 'light'
        ? 'bg-orange-100 text-orange-600 dark:bg-orange-600 dark:text-orange-100 hover:bg-orange-200 dark:hover:bg-orange-500 focus:ring-orange-50'
        : '',
      color == 'danger' && type != 'light'
        ? 'bg-red-100 text-red-600 dark:bg-red-600 dark:text-red-100 hover:bg-red-200 focus:ring-red-50'
        : '',
      color == 'danger' && type == 'light'
        ? 'bg-red-100 text-red-600 dark:bg-red-600 dark:text-red-100 hover:bg-red-200 focus:ring-red-50'
        : '',
      color == 'white'
        ? 'bg-white dark:bg-dark-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-dark-900 focus:ring-gray-50 shadow-sm'
        : '',
      color == 'gradient-purple' && type != 'light'
        ? 'text-white bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 hover:bg-gradient-to-br focus:ring-2 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800 font-medium shadow-sm border-none'
        : '',
       color == 'gradient-blue' && type != 'light'
        ? 'text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-2 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-sm border-none'
        : '',
      color == 'gradient-cyan' && type != 'light'
        ? 'text-white bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 shadow-sm border-none'
        : '',
      color == 'gradient-teal' && type != 'light'
        ? 'text-white bg-gradient-to-r from-teal-400 via-teal-500 to-teal-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-teal-300 dark:focus:ring-teal-800 shadow-sm border-none'
        : '',
      color == 'gradient-pink' && type != 'light'
        ? 'text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-pink-300 dark:focus:ring-pink-800 shadow-sm border-none'
        : '',
      color == 'gradient-red' && type != 'light'
      ? 'text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-2 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium shadow-sm border-none'
      : '',
      color == 'gradient-orange' && type != 'light'
      ? 'text-white bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 hover:bg-gradient-to-br focus:ring-2 focus:outline-none focus:ring-orange-300 dark:focus:ring-orange-800 font-medium shadow-sm border-none'
      : '',
      color == 'gradient-green' && type != 'light'
      ? 'text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-2 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium shadow-sm border-none'
      : '',
      color == 'gradient-lime' && type != 'light'
      ? 'text-gray-600 bg-gradient-to-r from-lime-200 via-lime-300 to-lime-500 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-lime-300 dark:focus:ring-lime-800 font-medium shadow-sm border-none'
      : '',
    ]">
    <span class="app-sm-absolute left-4" v-if="prefixIcon || loading || fulled">
      <app-icon v-if="prefixIcon" class="w-3" :name="prefixIcon"></app-icon>
    </span>
    <span class="flex-1"><slot></slot></span>
    <span
      class="app-sm-absolute sm:!unset right-4"
      v-if="suffixIcon || loading || fulled"
      :class="{
        'w-3 ml-2': suffixIcon || loading,
      }">
      <app-icon class="w-3" v-if="!loading" :name="suffixIcon"></app-icon>
      <app-icon v-else class="animate-spin w-3" name="spinner"></app-icon>
    </span>
  </button>
</template>
<script>
import Button from "@/mixins/Button";

export default {
  mixins: [Button]
};
</script>
<style>
@media only screen and (max-width: 639.5px) {
  .app-sm-absolute {
    position: absolute;
  }
}
</style>
