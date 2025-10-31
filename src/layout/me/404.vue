<template>
  <div class="py-12 bg-white dark:bg-dark-900 h-screen flex items-center">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="lg:text-center">
        <h2
          class="text-base text-indigo-600 font-semibold tracking-wide uppercase">
          {{ $t("layout.404.code") }}
        </h2>
        <p
          class="mt-2 text-lg leading-8 font-extrabold tracking-tight text-gray-900 dark:text-dark-50 sm:text-2xl">
          {{ $t("layout.404.not_found") }}
        </p>
        <p
          class="mt-4 max-w-2xl text-md text-gray-500 dark:text-dark-400 lg:mx-auto">
          {{ $t("layout.404.description") }}
        </p>
        <div class="mt-6 text-center">
          <app-button
            :rounded="true"
            class="mr-4"
            color="default"
            @click="openFeedback()"
            >{{ $t("component.preferences.feedback") }}</app-button
          >
          <app-button :rounded="true" color="primary" @click="returnHome()">{{
            $t("home_back")
          }}</app-button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import Emitter from "@/utils/Emitter";
export default {
  data() {
    return {};
  },
  methods: {
    openFeedback() {
      Emitter.emit("openPreferences", { activeMenu: "feedback" });
    },
    returnHome() {
      this.$router.push("/");
    },
  },
};
</script>
