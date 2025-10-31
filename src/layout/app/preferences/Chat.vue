<template>
  <app-list-action
    :label="$t('component.preferences.chat_sound')"
    icon="volume-off"
    :description="$t('component.preferences.chat_sound_description')">
    <el-switch
      v-model="currentUser.settings.chat.sound"
      @change="updateSettings"></el-switch>
  </app-list-action>
  <app-list-action
    :label="$t('component.preferences.chat_theme')"
    icon="brush"
    :flexible="true">
    <div class="md:ml-0 ml-10">
      <div
        v-for="color in colors"
        @click="setColor(color)"
        class="-m-0.5 md:mt-0 mt-4 md:float-right float-left mr-4 relative w-6 h-6 p-0.5 rounded-lg flex items-center justify-center cursor-pointer focus:outline-none"
        :class="[
          colorClasses[color].bg,
          color != currentUser.settings.chat.theme
            ? colorClasses[color].passive
            : colorClasses[color].active,
        ]"></div>
    </div>
  </app-list-action>
  <div class="md:px-6 px-0">
    <div class="rounded-xl mt-2 p-6 bg-gray-50 dark:bg-dark-900">
      <div class="flex justify-start mb-4">
        <div
          :class="themes[currentUser.settings.chat.theme].other.class"
          class="px-4 py-2.5 w-56 rounded-2xl rounded-bl-md">
          {{ $t("component.preferences.chat_me_sample_text") }}
        </div>
      </div>
      <div class="flex justify-end mb-4">
        <div
          :class="themes[currentUser.settings.chat.theme].me.class"
          class="px-4 py-2.5 w-56 rounded-2xl rounded-br-md">
          {{ $t("component.preferences.chat_other_sample_text") }}
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import PreferencesComponent from "../../../mixins/PreferencesComponent";
import { chatThemes } from "./../../../constans/config";

export default {
  data() {
    return {
      colors: ["gray", "sky", "indigo", "violet", "fuchsia"],
      colorClasses: {
        gray: {
          bg: "bg-gray-700",
          passive: "ring-2 ring-gray-200",
          active: "ring ring-offset-1 ring-gray-500",
        },
        sky: {
          bg: "bg-sky-700",
          passive: "ring-2 ring-sky-200",
          active: "ring ring-offset-1 ring-sky-500",
        },
        indigo: {
          bg: "bg-indigo-700",
          passive: "ring-2 ring-indigo-200",
          active: "ring ring-offset-1 ring-indigo-500",
        },
        violet: {
          bg: "bg-violet-700",
          passive: "ring-2 ring-violet-200",
          active: "ring ring-offset-1 ring-violet-500",
        },
        fuchsia: {
          bg: "bg-fuchsia-700",
          passive: "ring-2 ring-fuchsia-200",
          active: "ring ring-offset-1 ring-fuchsia-500",
        },
      },
    };
  },
  computed: {
    themes() {
      return chatThemes;
    },
  },
  methods: {
    setColor(color) {
      this.currentUser.settings.chat.theme = color;
      this.updateSettings();
    },
    setZoom() {
      this.updateSettings();
    },
  },
  mixins: [PreferencesComponent],
};
</script>
