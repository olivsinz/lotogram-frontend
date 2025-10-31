<template>
  <Teleport to="body">
    <TransitionRoot appear as="div" :show="open">
      <div
        as="div"
        class="fixed inset-0"
        :style="'z-index:' + zIndex"
        :static="true"
      >
        <div
          class="flex items-center justify-center min-h-screen md:pt-4 px-4 md:w-full text-center"
        >
          <TransitionChild
            as="template"
            enter="ease-out duration-300"
            enter-from="opacity-0"
            enter-to="opacity-100"
            leave="ease-in duration-200"
            leave-from="opacity-100"
            leave-to="opacity-0"
          >
            <div
              class="fixed inset-0 bg-black bg-opacity-75 transition-opacity"
            ></div>
          </TransitionChild>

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
            leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          >
            <div
              @click="handleOverlayClick"
              class="fixed top-0 bottom-0 left-0 right-0"
            >
              <div
                @click="handleModalClick"
                :id="'modal' + random"
                :class="[
                  'modal-' + size,
                  rounded == true ? 'rounded-xl' : 'rounded-none',
                ]"
                class="break-word border-2 dark:border-indigo-950 min-w-min app-modal inline-block bg-white dark:bg-black bg-opacity-90 text-left overflow-hidden shadow-xl transition-all duration-300"
              >
                <div
                  class="flex flex-col modal-body transition-all duration-300"
                >
                  <div
                    :class="{ 'shadow-modal': scrollPosition != 'top' }"
                    class="h-auto transition-all duration-300 relative border-b border-zinc-900"
                  >
                    <div class="absolute z-30 top-0 right-0 p-4">
                      <button
                        class="app-modal-close-button w-10 h-10 border-l-4 border-b-4 border-indigo-950 bg-gray-100 dark:bg-indigo-500 rounded-full flex items-center justify-center hover:bg-white hover:shadow-md"
                        @click="hide()"
                        v-if="closable"
                      >
                        <app-icon
                          name="times"
                          class="text-md text-gray-900 dark:text-dark-50"
                        ></app-icon>
                      </button>
                    </div>
                    <slot name="header"></slot>
                  </div>
                  <div
                    ref="modalBody"
                    @scroll="handleScroll"
                    :class="{ 'pt-3': scrollPosition != 'top' && scrollable }"
                    class="flex-1 transition-all duration-300 border-gray-200 overflow-auto mb-0"
                  >
                    <slot></slot>
                  </div>
                  <div
                    class="h-auto border-t border-zinc-900 bottom-0 absolute w-full sm:relative sm:w-auto bg-white dark:bg-black bg-opacity-10 backdrop-blur-lg z-10"
                    :class="{ 'shadow-modal': scrollPosition != 'bottom' }"
                  >
                    <slot name="footer"></slot>
                  </div>
                </div>
              </div>
            </div>
          </TransitionChild>
        </div>
      </div>
    </TransitionRoot>
  </Teleport>
</template>
<script>
import { TransitionChild, TransitionRoot } from "@headlessui/vue";
import Emitter from "@/utils/Emitter";

export default {
  props: {
    rounded: {
      required: false,
      default: true,
    },
    scrollable: {
      required: false,
      default: true,
    },
    size: {
      required: false,
      default: "large",
    },
    modelValue: {
      required: true,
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
    closable: {
      required: false,
      default: true,
    },
  },
  components: {
    TransitionChild,
    TransitionRoot,
  },
  data() {
    return {
      hideTimeout: null,
      scrollPosition: "top",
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
        document.querySelector(
          "#modal" + this.random + " input.el-input__inner"
        )
          ? document
              .querySelector("#modal" + this.random + " input.el-input__inner")
              .focus()
          : false;
        this.$emit("open");
      } else {
        Emitter.emit("closeModal");
        this.$emit("close");
      }
    },
  },
  methods: {
    handleOverlayClick(event) {
      if (this.closable && !event.target.closest(".app-modal")) {
        //this.hide();
      }
    },
    handleModalClick(e) {
      // e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      return false;
    },
    handleScroll() {
      this.scrollPosition = "bottom";
    },
    hide() {
      this.open = false;
    },
    handleKeyup(event) {
      if (event.code == "Escape" && this.closable) {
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
.modal-full {
  height: 100vh;
  width: 100%;
  border-radius: 0 !important;
}

.modal-fullpad {
  height: 90vh;
  width: 90%;
  margin-top: 5vh;
}

.modal-fullpad .modal-body {
  height: 100%;
}

.modal-large .modal-body {
  height: 90vh;
}
.modal-large {
  height: 90vh;
  margin-top: 5vh;
  max-width: 90%;
  width: 850px;
}
.modal-medium .modal-body {
  max-height: 80vh;
}
.modal-medium {
  max-height: 80vh;
  margin-top: 10vh;
  width: 650px;
  max-width: 650px;
  min-width: 650px;
}
.modal-small .modal-body {
  max-height: 80vh;
}
.modal-small {
  margin-top: 10vh;
  max-height: 80vh;
  height: auto;
  width: 470px;
  max-width: 470px;
  min-width: 470px;
}
.modal-mini .modal-body {
  max-height: 80vh;
  height: auto;
  overflow: none;
}
.modal-mini {
  margin-top: 10vh;
  max-height: 80vh;
  width: 400px;
  max-width: 400px;
  min-width: 400px;
}
.shadow-modal {
  box-shadow: 0 0 15px -4px rgba(0, 0, 0, 0.15);
}
</style>
