<template>
  <div
    class="w-full flex items-center cursor-pointer justify-center overflow-hidden aspect-square rounded-xl bg-white shadow-sm">
    <img
      v-if="
        ['JPG', 'JPEG', 'PNG', 'GIF'].includes(file.extension.toUpperCase())
      "
      class="w-full h-full object-cover"
      :src="file.url"
      alt="" />
    <app-icon
      type="duotone"
      v-else
      name="file"
      class="text-gray-500 text-2xl"></app-icon>
  </div>
</template>
<script>
export default {
  file: {
    src: {
      type: String,
      required: true,
    },
  },
  data() {
    return {};
  },
};
</script>
