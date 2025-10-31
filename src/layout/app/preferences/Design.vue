<template>
  <app-list-action
    :label="$t('layout.design.colors_title')"
    icon="palette"
    :flexible="true">
    <div class="md:ml-0 ml-10 md:mt-0 mt-4">
      <div
        v-for="color in colors"
        @click="setColor(color)"
        class="-m-0.5 md:float-right float-left mr-4 relative w-6 h-6 p-0.5 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
        :class="[
          colorClasses[color.key].bg,
          color.key != currentUser.settings.theme.color.key
            ? colorClasses[color.key].passive
            : colorClasses[color.key].active,
        ]"></div>
    </div>
  </app-list-action>
  <app-list-action
    :label="$t('layout.design.darkmode_title')"
    icon="moon"
    :description="$t('layout.design.darkmode_description')">
    <el-switch
      v-model="currentUser.settings.theme.dark"
      @change="updateSettings"></el-switch>
  </app-list-action>
  <app-list-action
    :label="$t('layout.design.center_contents_title')"
    icon="border-center-v"
    :description="$t('layout.design.center_contents_description')">
    <el-switch
      v-model="currentUser.settings.ui.container"
      @change="updateSettings"></el-switch>
  </app-list-action>
  <app-list-action
    :label="$t('layout.design.fixed_header_title')"
    icon="map-pin"
    :description="$t('layout.design.fixed_header_description')">
    <el-switch
      v-model="currentUser.settings.ui.stickyHeader"
      @change="updateSettings"></el-switch>
  </app-list-action>
  <app-list-action
    :label="$t('layout.design.hidden_navigation_title')"
    icon="compass"
    :description="$t('layout.design.hidden_navigation_description')">
    <el-switch
      v-model="currentUser.settings.ui.breadcrumbShowOnHover"
      @change="updateSettings"></el-switch>
  </app-list-action>
  <app-list-action
    :label="$t('layout.design.size_title')"
    icon="search-plus"
    :description="$t('layout.design.size_description')"
    :flexible="true">
    <el-input-number
      class="md:w-auto w-full"
      v-model="currentUser.settings.zoom"
      @change="setZoom()"
      :min="85"
      :max="115"
      :step="5"></el-input-number>
  </app-list-action>
</template>
<script>
import PreferencesComponent from "./../../../mixins/PreferencesComponent";
export default {
  data() {
    return {
      colors: [
        { key: "gray", value: "#3f3f46" },
        { key: "sky", value: "#0569a0" },
        { key: "indigo", value: "#4338ca" },
        { key: "violet", value: "#6d28d9" },
        { key: "fuchsia", value: "#a21caf" },
      ],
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
  computed: {},
  methods: {
    setColor(color) {
      this.currentUser.settings.theme.color = color;
      this.updateSettings();
    },
    setZoom() {
      this.updateSettings();
    },
  },
  mixins: [PreferencesComponent],
};
</script>
