<template>
  <div class="flex space-x-2">
    <div class="flex-1" v-for="code in 6">
      <el-input
        :ref="'code' + code"
        @keyup="next(code)"
        @paste="paste"
        :maxlength="1"
        v-model="codes[code]"></el-input>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    modelValue: {
      required: true,
      default: "",
    },
  },
  data() {
    return {
      codes: [],
      code: "",
    };
  },
  created() {},
  methods: {
    paste(evt) {
      let codes = this.codes;
      if (evt) {
        let codes = evt.clipboardData.getData("text").split("");
      }
    },
    next(code) {},
    prev() {},
  },
  computed: {
    code: {
      get() {
        this.modelValue.split("");
      },
      set() {
        let i = 1;
        this.codes.forEach((item) => {
          if (i > 6) return;
          this.codes[i] = item;
          this.code += item;
          i++;
        });
      },
    },
  },
};
</script>
