<template>
  <el-input
    :disabled="disabled"
    :ref="id"
    @keyup="$emit('keyup')"
    class="app-money-input"
    type="text"
    :maxlength="16"
    v-model="displayValue"
    @blur="isInputActive = false"
    @focus="handleFocus"></el-input>
</template>
<script>
export default {
  props: {
    modelValue: {
      required: true,
      default: "",
    },
    symbol: {
      required: false,
      default: false,
    },
    disabled: {
      required: false,
      default: false,
    },
  },
  data: function () {
    return {
      id: "app-price-input-" + Math.floor(Math.random() * 1000000 + 1),
      isInputActive: false,
    };
  },
  methods: {
    handleFocus() {
      this.isInputActive = true;
      this.$nextTick(() => {
        this.$refs[this.id].select();
      });
    },
  },
  computed: {
    displayValue: {
      get: function () {
        if (this.isInputActive) {
          return (
            isNaN(parseFloat(this.modelValue)) ? 0 : parseFloat(this.modelValue)
          ).toString();
        } else {
          let newValue = parseFloat(this.modelValue)
            .toString()
            .replace(",", ".");
          newValue = parseFloat(newValue);
          if (isNaN(newValue)) {
            newValue = 0;
          }
          let parts = newValue.toString().split(".");
          let secondValue;
          if (parts.length > 1) {
            secondValue = parts[parts.length - 1];
            parts.pop();
          } else {
            secondValue = "00";
          }
          let firstValue = parseFloat(
            parts
              .join(".")
              .toString()
              .replace(/[^\d\.]/g, "")
          );
          this.$emit(
            "update:modelValue",
            parseFloat(firstValue + "." + secondValue)
          );
          return (
            firstValue
              .toFixed(0)
              .replace(/(\d)(?=(\d{3})+(?:\.\d+)?$)/g, "$1,") +
            "." +
            secondValue +
            (this.symbol ? " " + this.symbol : "")
          );
        }
      },
      set: function (modifiedValue) {
        if (modifiedValue >= 99999998) modifiedValue = 99999998;
        this.$emit("update:modelValue", modifiedValue);
      },
    },
    displaySymbol: {
      get() {
        return this.symbol;
      },
      set(value) {
        this.$emit("update:symbol", value);
      },
    },
  },
};
</script>
<style scoped>
.app-money-input .el-input__inner {
  font-family: monospace !important;
  color: #111;
}
.app-money-input .el-input-group__prepend {
  @apply bg-gray-100 dark:bg-dark-700 rounded-l-lg rounded-r-none border-0 !important;
}
.app-money-input .el-select .el-input__inner {
  @apply border-0 rounded-l-lg rounded-br-none rounded-tr-none outline-none text-gray-900 dark:text-dark-50 !important;
}
</style>
