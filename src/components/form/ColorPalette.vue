<template>
  <div class="flex">
    <div
      v-for="item in colors"
      @click="color = item.value"
      class="mr-4 relative w-6 h-6 p-0.5 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
      :class="
        'bg-' +
        item.label +
        '-700 ' +
        ' hover:bg-' +
        item.label +
        '-500 ' +
        (item.value != color
          ? ' ring-2 ring-' + item.label + '-200'
          : ' ring ring-offset-1 ring-' + item.label + '-500')
      "></div>
  </div>
</template>
<script>
export default {
  props: {
    modelValue: {
      required: false,
    },
    tpye: {
      required: false,
      default: "tailwind",
    },
  },
  data() {
    return {
      colors: [
        { label: "gray", value: "#3f3f46" },
        { label: "sky", value: "#0569a0" },
        { label: "indigo", value: "#4338ca" },
        { label: "violet", value: "#6d28d9" },
        { label: "fuchsia", value: "#a21caf" },
      ],
    };
  },
  computed: {
    color: {
      set() {
        this.$emit("update:modelValue");
      },
      get() {
        return this.modelValue;
      },
    },
  },
  created() {},
};
</script>
