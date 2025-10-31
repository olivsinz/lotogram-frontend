<template>
  <el-tooltip
    :manual="true"
    v-model="tooltipVisible"
    effect="dark"
    placement="top">
    <template #content>
      <app-icon name="copy" type="solid" class="mr-2"></app-icon
      ><span>{{
        copied
          ? $t("component.clipboard.copied")
          : $t("component.clipboard.copy")
      }}</span>
    </template>
    <div
      class="inline-block cursor-pointer"
      @mouseenter="tooltipVisible = true"
      @mouseleave="tooltipVisible = false"
      @click="copy()">
      <slot></slot>
    </div>
  </el-tooltip>
</template>
<script>
import { ElMessage } from "element-plus";

export default {
  props: {
    content: {
      required: false,
      default: "",
    },
  },
  data() {
    return {
      tooltipVisible: false,
      copied: false,
    };
  },
  methods: {
    copy() {
      const el = document.createElement("textarea");
      el.value = this.content;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      const selected =
        document.getSelection().rangeCount > 0
          ? document.getSelection().getRangeAt(0)
          : false;
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      if (selected) {
        document.getSelection().removeAllRanges();
        document.getSelection().addRange(selected);
      }

      this.copied = true;
      this.tooltipVisible = true;
      let self = this;
      setTimeout(() => {
        self.tooltipVisible = false;
        self.copied = false;
      }, 2000);
    },
  },
};
</script>
