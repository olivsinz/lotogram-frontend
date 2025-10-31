<template>
  <TransitionRoot appear as="div" :show="open">
    <div
      as="div"
      class="fixed inset-0"
      :style="'z-index:' + zIndex"
      :static="true">
      <div
        class="flex items-end justify-center min-h-screen md:p-0 pb-20 w-full text-center sm:block">
        <span
          class="hidden sm:inline-block sm:align-middle sm:h-screen align-items"
          aria-hidden="true"
          >&#8203;</span
        >
        <TransitionChild
          as="template"
          enter="ease-out duration-300"
          enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          enter-to="opacity-100 translate-y-0 sm:scale-100"
          leave="ease-in duration-200"
          leave-from="opacity-100 translate-y-0 sm:scale-100"
          leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
          <div
            class="break-word h-screen w-full inline-block bg-white dark:bg-dark-900 text-left px-5 md:px-0 overflow-hidden shadow-xl transform transition-all duration-300">
            <div class="flex flex-col h-screen transition-all duration-300">
              <button
                v-if="!container"
                class="fixed top-5 right-5 z-50 w-8 h-8 bg-gray-100 dark:bg-dark-700 rounded-full flex items-center justify-center hover:bg-white hover:shadow-md"
                @click="hide()">
                <app-icon
                  name="times"
                  class="w-4 h-4 text-gray-900 dark:text-dark-50"></app-icon>
              </button>
              <div
                v-if="$slots.header"
                class="h-auto pt-4 sm:pt-14 sm:pb-8 pb-2 transition-all duration-300">
                <div :class="{ 'fuller-container relative': container }">
                  <div class="absolute z-10 -top-5 -right-5 p-4">
                    <button
                      v-if="container"
                      class="w-8 h-8 bg-gray-100 dark:bg-dark-700 rounded-full flex items-center justify-center hover:bg-white hover:shadow-md"
                      @click="hide()">
                      <app-icon
                        name="times"
                        class="w-4 h-4 text-gray-900 dark:text-dark-50"></app-icon>
                    </button>
                  </div>
                  <slot name="header"></slot>
                </div>
              </div>
              <div
                :class="removePadding ? '' : 'py-6'"
                class="flex-1 transition-all duration-300 border-gray-200 overflow-auto">
                <div :class="{ 'fuller-container relative': container }">
                  <slot></slot>
                </div>
              </div>
              <div
                v-if="$slots.footer"
                class="h-auto pb-4 sm:pb-14 sm:pt-8 pt-2">
                <div :class="{ 'fuller-container relative': container }">
                  <slot name="footer"></slot>
                </div>
              </div>
            </div>
          </div>
        </TransitionChild>
      </div>
    </div>
  </TransitionRoot>
</template>
<script>
import { TransitionChild, TransitionRoot } from "@headlessui/vue";

export default {
  props: {
    size: {
      required: false,
      default: "large",
    },
    modelValue: {
      required: true,
      default: false,
    },
    container: {
      required: false,
      default: false,
    },
    title: {
      required: false,
      default: false,
    },
    zIndex: {
      required: false,
      default: 50,
    },
    removePadding: {
      required: false,
      default: false,
    },
  },
  components: {
    TransitionChild,
    TransitionRoot,
  },
  data() {
    return {
      random: Math.floor(Math.random() * 10000000000 + 1),
    };
  },
  created() {
    window.document.addEventListener("keyup", this.handleKeyup);
  },
  beforeUnmount() {
    window.document.removeEventListener("keyup", this.handleKeyup);
  },
  computed: {
    open: {
      set(value) {
        this.$emit("update:modelValue", value);
      },
      get() {
        return this.modelValue;
      },
    },
    disabledInfinity() {
      return this.loading || this.noMore;
    },
  },
  watch: {
    open(value) {
      if (value) {
        this.$emit("open");
      } else {
        this.$emit("close");
      }
    },
  },
  methods: {
    hide() {
      this.open = false;
    },
    handleKeyup(event) {
      if (event.code == "Escape") {
        this.open = false;
      }
    },
    infinty() {
      this.$emit("infinity");
    },
  },
};
</script>
<style>
.fuller-container {
  width: 700px;
  margin-left: auto;
  margin-right: auto;
}
</style>
