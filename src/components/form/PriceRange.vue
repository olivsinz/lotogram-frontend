<template>
  <div class="flex gap-4">
    <div class="flex-1">
      <app-price-input :symbol="symbol" v-model="firstPrice"></app-price-input>
    </div>
    <div class="flex-1">
      <app-price-input :symbol="symbol" v-model="secondPrice"></app-price-input>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    modelValue: {
      required: false,
      default: null,
    },
    symbol: {
      required: false,
      default: null,
    },
  },
  data() {
    return {
      firstPrice: 0,
      secondPrice: 0,
    };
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
  watch: {
    firstPrice() {
      this.value = [this.firstPrice, this.secondPrice];
    },
    secondPrice() {
      this.value = [this.firstPrice, this.secondPrice];
    },
  },
};
</script>
