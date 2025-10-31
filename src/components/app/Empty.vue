<template>
  <div class="md:py-4 py-8 text-center">
    <div v-if="icon" class="mb-3 text-5xl opacity-20">
      <app-icon :name="emptyIcon" type="duotone"></app-icon>
    </div>
    <app-svg v-else class="w-1/5 md:w-2/5 mx-auto" :src="emptyImage" />
    <h6
      v-if="emptyTitle"
      class="tracking-wider text-zinc-500 uppercase mt-1 text-xs"
    >
      {{ emptyTitle }}
    </h6>
    <span
      v-if="emptyDescription"
      class="block text-gray-700 dark:text-dark-200 w-4/5 mx-auto mt-2 text-sm"
    >
      {{ emptyDescription }}
    </span>
    <div class="mt-5">
      <slot></slot>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    icon: {
      required: false,
      default: "boxes-stacked",
    },
    title: {
      required: false,
      default: false,
    },
    description: {
      required: false,
      default: false,
    },
    image: {
      required: false,
      default: false,
    },
  },
  data() {
    return {
      emptyTitle: false,
      emptyDescription: false,
      emptyIcon: false,
      emptyImage: false,
    };
  },
  created() {
    this.emptyTitle =
      !this.title || this.title == "" ? this.$t("no_records") : this.title;
    this.emptyDescription =
      !this.description || this.description == ""
        ? this.$t("no_records_found")
        : this.description;
    this.emptyIcon = !this.icon || this.icon == "" ? "face-frown" : this.icon;
    this.emptyImage =
      !this.image || this.image == ""
        ? "/assets/img/svg/empty.svg?v=1"
        : this.image;
  },
};
</script>
