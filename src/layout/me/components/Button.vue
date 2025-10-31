<template>
  <button
    :ref="id"
    type="button"
    class="relative inline-flex space-x-3 text-capitalize rounded-2xl justify-center items-center border-b-4 border-l-2 text-xs font-medium disabled:bg-opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-0"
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
        'text-zinc-700 bg-zinc-100 hover:!bg-zinc-100 cursor-not-allowed opacity-60':
          disabledLight,
      },
      color == 'primary' && type == 'light'
        ? 'text-white  bg-gradient-to-br from-indigo-400 to-indigo-600 border-indigo-800 hover:bg-indigo-700 focus:ring-indigo-500 shadow-lg'
        : '',
      color == 'primary' && type != 'light'
        ? 'text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:ring-indigo-500 shadow-sm'
        : '',
      color == 'default' && type != 'light'
        ? 'bg-zinc-100 text-white bg-gradient-to-br from-zinc-400 to-zinc-600 border-zinc-800 hover:bg-zinc-200 dark:hover:bg-dark-600 focus:ring-zinc-50 dark:focus:ring-dark-800'
        : '',
      color == 'default' && type == 'light'
        ? 'bg-zinc-100 text-zinc-900 dark:text-zinc-50 dark:bg-zinc-700 border-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-600 focus:ring-zinc-50 dark:focus:ring-dark-800'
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
        ? 'bg-white dark:bg-dark-800 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-dark-900 focus:ring-zinc-50 shadow-sm'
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
        ? 'text-zinc-600 bg-gradient-to-r from-lime-200 via-lime-300 to-lime-500 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-lime-300 dark:focus:ring-lime-800 font-medium shadow-sm border-none'
        : '',
    ]"
  >
    <span class="app-sm-absolute left-4" v-if="prefixIcon || loading || fulled">
      <app-icon v-if="prefixIcon" class="w-3" :name="prefixIcon"></app-icon>
    </span>
    <span class="flex-1"><slot></slot></span>
    <span
      class="app-sm-absolute sm:!unset right-4"
      v-if="suffixIcon || loading || fulled"
      :class="{
        'w-3 ml-2': suffixIcon || loading,
      }"
    >
      <app-icon class="w-3" v-if="!loading" :name="suffixIcon"></app-icon>
      <app-icon v-else class="animate-spin w-3" name="spinner"></app-icon>
    </span>
  </button>
</template>
<script>
export default {
  props: {
    size: {
      required: false,
      default: "md",
    },
    rounded: {
      required: false,
      default: false,
    },
    color: {
      required: false,
      default: "primary",
    },
    disabled: {
      required: false,
      default: false,
    },
    disabledLight: {
      required: false,
      default: false,
    },
    prefixIcon: {
      required: false,
      default: false,
    },
    suffixIcon: {
      required: false,
      default: false,
    },
    fulled: {
      required: false,
      default: false,
    },
    type: {
      required: false,
      default: "light", //light, solid
    },
    loading: {
      required: false,
      default: false,
    },
    flexible: {
      required: false,
      default: false,
    },
    smFlexible: {
      required: false,
      default: false,
    },
  },
  data() {
    return {
      id: "app-button-" + Math.floor(Math.random() * 1000000 + 1),
      prefixIconComponent: false,
      suffixIconComponent: false,
    };
  },
  created() {},
  methods: {
    focus() {
      this.$refs[this.id].focus();
    },
  },
  computed: {},
};
</script>
<style>
@media only screen and (max-width: 639.5px) {
  .app-sm-absolute {
    position: absolute;
  }
}
</style>
