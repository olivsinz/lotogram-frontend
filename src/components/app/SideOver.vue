<!-- This example requires Tailwind CSS v2.0+ -->
<template>
  <TransitionRoot as="template" :show="open">
    <div class="fixed z-50 inset-0 overflow-hidden" @close="open = false">
      <div class="absolute inset-0 overflow-hidden">
        <div
          class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />

        <div class="fixed inset-y-0 right-0 sm:pl-10 max-w-full flex">
          <TransitionChild
            as="template"
            enter="transform transition ease-in-out duration-500 sm:duration-700"
            enter-from="translate-x-full"
            enter-to="translate-x-0"
            leave="transform transition ease-in-out duration-500 sm:duration-700"
            leave-from="translate-x-0"
            leave-to="translate-x-full">
            <div class="w-screen sm:max-w-lg">
              <div
                class="h-full flex flex-col bg-white dark:bg-dark-900 overflow-y-scroll">
                <div class="border-b p-6 border-gray-100 dark:border-dark-700">
                  <div class="flex items-start justify-between">
                    <div
                      v-if="title"
                      class="text-lg font-bold text-gray-900 dark:text-dark-50">
                      {{ title }}
                    </div>
                    <div class="absolute z-10 top-0 right-0 p-4">
                      <button
                        class="w-8 h-8 bg-gray-100 dark:bg-dark-700 rounded-full flex items-center justify-center hover:bg-white hover:shadow-md"
                        @click="open = false">
                        <app-icon
                          name="times"
                          class="w-4 h-4 text-gray-900 dark:text-dark-50"></app-icon>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="mt-6 relative flex-1 px-4 sm:px-6 overflow-auto">
                  <slot></slot>
                </div>
                <div
                  class="h-auto border-t border-gray-100 dark:border-dark-700 p-6">
                  <slot name="footer"></slot>
                </div>
              </div>
            </div>
          </TransitionChild>
        </div>
      </div>
    </div>
  </TransitionRoot>
</template>

<script>
import {
  Dialog,
  DialogOverlay,
  DialogTitle,
  TransitionChild,
  TransitionRoot,
} from "@headlessui/vue";

export default {
  props: {
    modelValue: {
      required: true,
      default: false,
    },
    title: {
      required: false,
      default: false,
    },
  },
  components: {
    Dialog,
    DialogOverlay,
    DialogTitle,
    TransitionChild,
    TransitionRoot,
  },
  data() {
    return {};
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
  },
};
</script>
