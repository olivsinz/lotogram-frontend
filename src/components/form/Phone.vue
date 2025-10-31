<template>
  <div>
    <el-input
      :maxlength="10"
      :show-word-limit="true"
      ref="phoneInput"
      class="phone-select"
      v-model="phoneNumber">
      <template #prepend>
        <div class="flex">
          <div>
            <el-select
              @change="handleChange"
              filterable
              v-model="code"
              :style="'width:' + selectSize + 'px'">
              <el-option
                class="w-64 sm:w-auto"
                :label="'+' + code.code"
                :value="'+' + code.code"
                v-for="code in codes">
                <span class="mr-3 text-gray-900 dark:text-dark-50">{{
                  code.country
                }}</span>
                <span class="text-gray-500 dark:text-dark-300 font-normal"
                  >+{{ code.code }}</span
                >
              </el-option>
            </el-select>
          </div>
        </div>
      </template>
    </el-input>
  </div>
</template>
<script>
import phoneCodes from "../../constans/phoneCodes";

export default {
  props: {
    modelValue: {
      required: true,
      default: "",
    },
  },
  data() {
    return {
      code: null,
      phoneNumber: "",
      visible: false,
      errors: [],
      loading: false,
    };
  },
  mounted() {
    let self = this;
    setTimeout(() => {
      self.setCode();
    }, 250);
  },
  computed: {
    codes: () => {
      return phoneCodes;
    },
    selectSize() {
      return this.code ? this.code.length * 15 + 28 : 100;
    },
  },
  watch: {
    code: function () {
      this.set();
    },
    phoneNumber: function () {
      this.set();
    },
  },
  methods: {
    set() {
      this.$emit(
        "update:modelValue",
        this.phoneNumber && this.phoneNumber.length > 0
          ? this.code + this.phoneNumber
          : ""
      );
    },
    setValue() {
      this.phoneNumber =
        this.code && this.modelValue && this.modelValue.split(this.code)[1]
          ? this.modelValue.split(this.code)[1]
          : this.modelValue;
    },
    setCode() {
      phoneCodes.forEach((item) => {
        if (this.modelValue && this.modelValue.split("+" + item.code)[1]) {
          this.code = "+" + item.code;
          this.setValue();
          return;
        }
      });
      this.setCodeWithLang();
    },
    setCodeWithLang() {
      // let language = navigator.language || navigator.userLanguage;
      // language = language.split("-")[0].toUpperCase();
      // phoneCodes.forEach((item) => {
      //   if (item.country_code == language) {
      //     this.code = "+" + item.code;
      //   }
      // });
      if (!this.code) this.code = "+90";
    },
    handleChange() {
      this.$nextTick(() => {
        this.$refs.phoneInput.focus();
      });
    },
  },
};
</script>
<style>
.phone-select .el-input-group__prepend {
  @apply bg-gray-100 dark:bg-dark-700 rounded-l-lg rounded-r-none border-0 !important;
}
.phone-select .el-input-group__prepend:has(.el-input__inner:focus) {
  @apply ring-2 ring-gray-400 shadow-none !important;
}
.phone-select .el-select .el-input__wrapper:has(.el-input__inner:focus) {
  @apply border-0 !important;
}

.phone-select .el-select .el-input__inner {
  @apply border-0 rounded-l-lg rounded-br-none rounded-tr-none outline-none text-gray-900 dark:text-dark-50 !important;
}
</style>
