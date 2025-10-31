<template>
  <Modal size="mini" v-model="visible">
    <template #header>
      <div class="p-6">
        <app-title
          :icon="icon"
          :description="description || this.$t('confirm_description')"
          >{{ title || this.$t("confirm_title") }}</app-title
        >
      </div>
    </template>
    <div class="p-6" v-if="$slots.default">
      <div class="mt-2" @keyup.enter="confirm">
        <slot></slot>
      </div>
    </div>
    <template #footer>
      <div class="flex flex-col p-6 space-y-3">
        <div>
          <app-button
            :fulled="true"
            size="lg"
            color="default"
            class="w-full"
            @click="cancel"
            :prefix-icon="cancelButtonIcon"
          >
            {{ cancelButtonText || $t("cancel") }}
          </app-button>
        </div>
        <div>
          <app-button
            :fulled="true"
            id="confirmButton"
            size="lg"
            class="w-full"
            :suffix-icon="confirmButtonIcon"
            :loading="loading"
            @click="confirm"
          >
            {{ confirmButtonText || $t("go_ahead") }}
          </app-button>
        </div>
      </div>
    </template>
  </Modal>
</template>
<script>
import Modal from "./Modal.vue";
export default {
  emits: ["confirm", "cancel"],
  components: {
    Modal,
  },
  props: {
    modelValue: {
      required: true,
    },
    title: {
      required: true,
      default: false,
    },
    description: {
      required: true,
      default: false,
    },
    icon: {
      required: false,
      default: "trash",
    },
    confirmButtonText: {
      required: false,
      default: false,
    },
    confirmButtonIcon: {
      required: false,
      default: "check",
    },
    cancelButtonText: {
      required: false,
      default: false,
    },
    cancelButtonIcon: {
      required: false,
      default: "times",
    },
    closeOnConfirm: {
      required: false,
      default: true,
    },
    loading: {
      required: false,
      default: false,
    },
    closeOnCancel: {
      required: false,
      default: true,
    },
  },
  data() {
    return {};
  },
  created() {
    this.setDefaults();
  },
  computed: {
    visible: {
      set(val) {
        this.$emit("update:modelValue", val);
      },
      get() {
        return this.modelValue;
      },
    },
  },
  watch: {
    visible(val) {},
  },
  methods: {
    setDefaults() {},
    confirm() {
      if (this.closeOnConfirm) this.visible = false;
      this.$emit("confirm");
    },
    cancel() {
      if (this.closeOnCancel) this.visible = false;

      this.$emit("cancel");
    },
  },
};
</script>
