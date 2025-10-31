<template>
  <el-config-provider :locale="locale">
    <router-view />
  </el-config-provider>
</template>
<script>
import tr from "element-plus/dist/locale/tr.mjs";
import en from "element-plus/dist/locale/en.mjs";

export default {
  data() {
    return {
      locale: tr,
    };
  },
};
</script>
<style>
html {
  @apply bg-white dark:bg-black;
}
body {
  @apply bg-white dark:bg-gradient-to-br dark:from-zinc-950 dark:to-zinc-800 dark:text-white;
}
.text-gradient-primary {
  @apply whitespace-pre-line bg-gradient-to-r from-pink-600 to-indigo-400 inline-block text-transparent bg-clip-text;
}
.text-gradient-secondary {
  @apply whitespace-pre-line bg-gradient-to-r from-indigo-600 to-white inline-block text-transparent bg-clip-text;
}
.el-notification {
  @apply border-transparent backdrop-blur-lg bg-opacity-20 bg-black rounded-2xl !important;
}
</style>
