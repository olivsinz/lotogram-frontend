<template>
  <div
    class="relative"
    :class="[$slots.default ? 'inline-block' : 'w-full text-center mb-4']">
    <div
      :class="[
        $slots.default
          ? ''
          : 'border border-gray-200 overflow-hidden border-dashed',
        rounded == true 
        ? 'rounded-xl'
        : 'rounded-none'
      ]"
      @dragover="dragover"
      @dragleave="dragleave"
      @drop="drop">
      <input
        class="w-px h-px opacity-0 overflow-hidden absolute"
        type="file"
        :id="id"
        @change="handleChange"
        :ref="id"
        :multiple="multiple" />
      <template v-if="$slots.default">
        <label
          :for="id"
          class="absolute top-0 right-0 left-0 bottom-0 cursor-pointer"></label>
        <slot v-if="files.length == 0 && !multiple"></slot>
      </template>
      <label v-else :for="id" class="block cursor-pointer">
        <div class="p-6 block text-gray-600 dark:text-dark-300 text-sm">
          {{ $t("view.ticket.files_area_description_start") }}
          <app-badge
            size="small"
            color="default"
            class="mr-1 mt-2"
            prefix-icon="upload">
            {{ $t("view.ticket.files_area_description_middle") }}
          </app-badge>
          {{ $t("view.ticket.files_area_description_end") }}
        </div>
      </label>
      <div
        v-if="showList && files.length > 0"
        :class="
          multiple
            ? 'mt-4 text-left px-3 pt-3 pb-1 bg-gray-50 dark:bg-dark-800'
            : ''
        ">
        <app-files
          @remove="remove"
          :files="files"
          mode="upload"
          :action="false"></app-files>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    rounded: {
      required: false,
      default: true
    },
    showList: {
      required: false,
      default: true,
    },
    multiple: {
      required: false,
      default: true,
    },
    max: {
      required: false,
      default: 100,
    },
    modelValue: {
      required: true,
    },
  },
  data() {
    return {
      files: [],
      id: Math.floor(Math.random() * 1000000).toString() + "file",
    };
  },
  computed: {
    renderFiles: {
      set(value) {
        this.$emit("update:modelValue", value);
      },
      get() {
        return this.modelValue;
      },
    },
  },
  watch: {
    modelValue: function (value) {
      if (value && JSON.parse(JSON.stringify(value)).length == 0)
        this.files = [];
    },
  },
  created() {},
  beforeUnmount() {
    document.body.style.overflowX = "auto";
    document.body.style.overflowY = "scroll";
  },
  methods: {
    clearFiles() {
      this.files = [];
      this.renderFiles = [];
    },
    handleChange() {
      let files = this.$refs[this.id].files;
      this.renderFiles = this.multiple
        ? Array.from(files).concat(Array.from(this.modelValue))
        : files[0];
      if (this.showList) {
        let totalfiles = this.$refs[this.id].files.length;
        for (let index = 0; index < totalfiles; index++) {
          let reader = new FileReader();
          let self = this;
          reader.onload = (event) => {
            self.files.push({
              name: files[index].name,
              size: files[index].size,
              type: files[index].type,
              url: event.target.result,
            });
          };
          reader.readAsDataURL(files[index]);
        }
        this.$emit("select-change", files);
      }
    },
    remove(name) {
      let itemKey = false;
      this.files.forEach((item, key) => {
        if (item.name == name) itemKey = key;
      });
      this.files.splice(itemKey, 1);
      itemKey = false;
      this.renderFiles.forEach((item, key) => {
        if (item.name == name) itemKey = key;
      });
      this.renderFiles.splice(itemKey, 1);
    },
    dragover(event) {
      event.preventDefault();
      if (!event.currentTarget.classList.contains("bg-green-300")) {
        event.currentTarget.classList.remove("bg-gray-100");
        event.currentTarget.classList.add("bg-green-300");
      }
    },
    dragleave(event) {
      event.currentTarget.classList.add("bg-gray-100");
      event.currentTarget.classList.remove("bg-green-300");
    },
    drop(event) {
      event.preventDefault();
      this.$refs[this.id].files = event.dataTransfer.files;
      this.onChange();
      event.currentTarget.classList.add("bg-gray-100");
      event.currentTarget.classList.remove("bg-green-300");
    },
  },
};
</script>
<style>
[v-cloak] {
  display: none;
}
</style>
