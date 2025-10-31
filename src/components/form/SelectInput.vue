<template>
  <div
    v-for="option in options"
    class="flex cursor-pointer gap-3 py-3 mb-3 border rounded-xl px-4"
    :class="
      this.value.id == option.id
        ? 'border-indigo-500 ring-2 ring-indigo-200 ring-offset-1'
        : 'border-gray-200 dark:border-gray-800'
    "
    @click="select(option)">
    <div class="w-auto">
      <app-icon
        :class="this.value.id == option.id ? 'text-indigo-500' : ''"
        :type="this.value.id == option.id ? 'solid' : 'light'"
        :name="icons[type]"></app-icon>
    </div>
    <div
      class="flex-1"
      :class="this.value.id == option.id ? 'text-indigo-500' : ''">
      {{ option.name }}
    </div>
  </div>
</template>
<script>
export default {
  props: {
    type: {
      required: false,
      default: "checkbox",
    },
    multiple: {
      required: false,
      default: false,
    },
    options: {
      required: false,
      default: false,
    },
    modelValue: {
      required: true,
      default: false,
    },
  },
  data() {
    return {
      icons: {
        radio: "circle-check",
        checkbox: "square-check",
      },
    };
  },
  methods: {
    select(value) {
      this.value;
    },
  },
  computed: {
    value: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit("update:modelValue", value);
      },
    },
  },
};
</script>
