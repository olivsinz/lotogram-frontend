<template>
  <h2 class="font-bold flex items-center md:text-2xl text-xl">
    <div class="flex-1 flex items-start md:items-center flex-col sm:flex-row">
      <span
        @click="emitBack()"
        class="text-gray-500 dark:text-dark-300 inline-block transition-all duration-300 font-normal text-sm md:text-base"
        :class="
          withBack
            ? 'max-w-96 opacity-100 mr-6 cursor-pointer'
            : 'max-w-0 opacity-0 h-0 overflow-hidden'
        ">
        <app-icon name="arrow-left" type="light" class="mr-2"></app-icon>
        {{ $t("back") }}
      </span>
      <div class="mt-2 md:mt-0 flex items-center pr-7">
        <app-icon
          v-if="icon"
          :name="icon"
          :type="iconType"
          class="mr-4 w-auto"></app-icon>
        <span class="line-clamp-1 flex-1" v-if="$slots.default">
          <slot></slot>
        </span>
      </div>
    </div>
    <div class="w-auto">
      <template v-if="$slots.action">
        <slot name="action"></slot>
      </template>
    </div>
  </h2>
  <span
    v-if="description"
    class="line-clamp-3 text-sm font-normal block mt-2 text-gray-500 dark:text-dark-400">
    {{ description }}
  </span>
</template>
<script>
export default {
  props: {
    icon: {
      required: false,
      default: false,
    },
    title: {
      required: false,
      default: false,
    },
    description: {
      required: false,
      default: false,
    },
    withBack: {
      required: false,
      default: false,
    },
    iconType: {
      required: false,
      default: "light",
    },
  },
  data() {
    return {};
  },
  methods: {
    stripHtml(html) {
      let tmp = document.createElement("DIV");
      tmp.innerHTML = html;
      return tmp.textContent || tmp.innerText || "";
    },
    emitBack() {
      this.$emit("back");
    },
  },
};
</script>
