<template>
  <div class="app-form-icon-input">
    <el-popover
      placement="top"
      :width="400"
      trigger="manual"
      v-model:visible="visible">
      <div class="p-4 border-b border-gray-100">
        <el-input v-model="searchKey">
          <template #prefix>
            <app-icon name="search"></app-icon>
          </template>
        </el-input>
      </div>
      <div class="p-4" v-if="visible" style="max-height: 300px; overflow: auto">
        <div class="grid grid-cols-4 gap-3">
          <div
            v-for="icon in icons"
            :class="{ 'bg-indigo-700': icon === selectedIcon }"
            @click="selectIcon(icon)"
            class="hover:bg-indigo-700 group rounded-xl p-2 truncate cursor-pointer">
            <div class="flex items-center">
              <div class="text-center flex-1 truncate">
                <app-icon
                  :class="[
                    icon === selectedIcon ? 'text-white' : 'text-gray-700',
                  ]"
                  :name="icon"
                  class="group-hover:text-white text-2xl mb-2"></app-icon>
                <span
                  :class="[
                    icon === selectedIcon ? 'text-white' : 'text-gray-500',
                  ]"
                  class="truncate font-normal block group-hover:text-white">
                  {{ icon.replace("-", " ") }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="p-4 border-t border-gray-100">
        <app-button
          color="default"
          @click="visible = false"
          :fulled="true"
          size="lg"
          >{{ $t("cancel") }}</app-button
        >
      </div>
      <template #reference>
        <div v-if="selectedIcon == ''">
          <el-input
            @click="visible = true"
            :value="selectedIcon"
            readonly></el-input>
        </div>
        <div v-else>
          <el-input @click="visible = true" readonly :value="selectedIcon">
            <template #prefix>
              <app-icon :name="selectedIcon"></app-icon>
            </template>
          </el-input>
        </div>
      </template>
    </el-popover>
  </div>
</template>
<script>
import ics from "./../../constans/icons";

export default {
  props: {
    modelValue: {
      required: false,
      default: "",
    },
  },
  computed: {
    selectedIcon: {
      set(value) {
        this.$emit("update:modelValue", value);
        this.visible = false;
      },
      get() {
        return this.modelValue;
      },
    },
    icons() {
      return ics.fa.filter((item) => item.includes(this.searchKey));
    },
  },
  created() {},
  methods: {
    selectIcon(item) {
      this.selectedIcon = item;
    },
  },
  data() {
    return {
      searchKey: "",
      visible: false,
    };
  },
};
</script>
