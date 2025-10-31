<template>
  <el-input
    @keyup="$emit('keyup')"
    class="app-money-input"
    type="text"
    v-model="displayValue"
    @blur="isInputActive = false"
    @focus="isInputActive = true">
    <template #prepend>
      <app-currency-input
        @change="change"
        v-model="currency"></app-currency-input>
    </template>
  </el-input>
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
  },
  data: function () {
    return {
      isInputActive: false,
      currency: null,
    };
  },
  created() {
    this.currency = this.modelValue.currency;
  },
  methods: {
    change(value) {
      this.$emit("update:modelValue", {
        amount: this.modelValue.amount,
        currency: value,
      });
    },
  },
  computed: {
    displayValue: {
      get: function () {
        if (this.isInputActive) {
          return this.modelValue.amount.toString();
        } else {
          let newValue = this.modelValue.amount.toString().replace(",", ".");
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
          this.$emit("update:modelValue", {
            amount: parseFloat(firstValue + "." + secondValue),
            currency: this.currency,
          });
          return (
            firstValue
              .toFixed(0)
              .replace(/(\d)(?=(\d{3})+(?:\.\d+)?$)/g, "$1.") +
            "," +
            secondValue +
            (this.symbol ? " " + this.symbol : "")
          );
        }
      },
      set: function (modifiedValue) {
        this.$emit("update:modelValue", {
          amount: modifiedValue,
          currency: this.currency,
        });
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
<style>
.app-money-input .el-input-group__prepend {
  @apply bg-gray-100 dark:bg-dark-700 rounded-l-lg rounded-r-none border-0 !important;
}
.app-money-input .el-select .el-input__inner {
  @apply rounded-l-lg rounded-br-none rounded-tr-none outline-none text-gray-900 dark:text-dark-50 !important;
}
.app-money-input .el-input__inner {
  font-family: monospace !important;
  color: #111;
}
</style>
