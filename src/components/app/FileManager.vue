<template>
  <template v-if="selected.length == 0">
    <div @click="showVisible" v-if="$slots.reference">
      <slot name="reference"></slot>
    </div>
    <div
      class="rounded-xl bg-gray-50 h-full w-full flex items-center justify-center"
      @click="showVisible"
      v-else>
      <app-empty icon="image">
        <app-button :rounded="true" color="default">
          {{ $t("select_image") }}
        </app-button>
      </app-empty>
    </div>
  </template>
  <template v-else>
    <div v-if="!$slots.reference || preview">
      <div
        class="p-3 cursor-pointer rounded-xl odd:bg-gray-100 flex items-center space-x-5"
        v-for="item in selected">
        <div
          class="w-24 group relative rounded-xl border-2 border-white overflow-hidden">
          <div
            class="absolute bg-white p-5 bg-opacity-30 top-0 right-0 left-0 bottom-0 hidden group-hover:flex flex-col h-full">
            <div class="flex-1 flex justify-center items-center">
              <app-icon
                @click="showVisible"
                class="mr-3"
                name="edit"></app-icon>
              <app-icon name="trash" @click="removeFile(item)"></app-icon>
            </div>
          </div>
          <img :src="item.url" alt="" />
        </div>
        <div class="flex-1">
          <h2 class="font-medium text-sm line-clamp-1">{{ item.name }}</h2>
          <small class="text-gray-500 line-clamp-1">{{ item.extension }}</small>
        </div>
      </div>
    </div>
    <div @click="showVisible" v-else>
      <slot name="reference"></slot>
    </div>
  </template>
  <Modal :scrollable="false" v-model="visible">
    <template #header>
      <div class="p-6">
        <app-title
          icon="image"
          :description="$t('component.file_manager.description')">
          {{ $t("component.file_manager.title") }}
        </app-title>
        <div class="flex gap-2 justify-center mt-4 w-full">
          <div
            class="flex rounded-full bg-gray-100 text-black dark:text-white p-1 text-sm">
            <div
              @click="upload = false"
              :class="upload ? '' : 'bg-white'"
              class="cursor-pointer rounded-full px-4 py-1.5">
              <app-icon name="images" class="mr-2"></app-icon>{{ $t("files") }}
            </div>
            <div
              @click="showUpload"
              :class="upload ? 'bg-white' : ''"
              class="cursor-pointer rounded-full px-3 py-1.5">
              <app-icon
                :name="uploadLoading ? 'loader' : 'upload'"
                :class="uploadLoading ? 'animate-spin' : ''"
                class="mr-2"></app-icon
              >{{ $t("upload") }}
            </div>
          </div>
        </div>
      </div>
    </template>
    <div class="h-full flex flex-col items-center justify-center relative">
      <template v-if="!upload">
        <template v-if="filters.created_at.length == 0">
          <div
            class="grid bg-gray-100 h-full w-full overflow-auto px-6 pb-6 pt-12 grid-cols-5 gap-4">
            <div
              class="text-center"
              @click="setFilter('created_at', item.value())"
              v-for="item in shortcuts">
              <div
                class="w-full flex items-center cursor-pointer justify-center overflow-hidden aspect-square hover:scale-105 transition-all duration-300">
                <app-icon
                  name="folder"
                  class="text-indigo-500"
                  style="font-size: 120px"
                  type="duotone"></app-icon>
              </div>
              <h2 class="form-medium mb-0 line-clamp-2">{{ item.text }}</h2>
            </div>
          </div>
        </template>
        <template v-else>
          <div
            v-if="filters.created_at.length > 0 && !loading"
            class="pb-5 text-left">
            <app-badge suffix-icon="times" @click="filters.created_at = []" class="cursor-pointer">
              {{ $t("date") }}
            </app-badge>
          </div>
          <app-empty
            icon="image"
            :title="$t('view.order.files_not_found_title')"
            :description="$t('view.order.files_not_found_description')"
            v-if="files.length == 0 && !loading">
            <div class="mt-4">
              <app-button
                @click="showUpload"
                color="default"
                prefix-icon="image"
                suffix-icon="plus"
                >{{ $t("view.order.files_add_button") }}</app-button
              >
            </div>
          </app-empty>
          <app-skeleton v-if="loading"></app-skeleton>
          <template v-else>
            <div class="flex h-full w-full">
              <div
                v-if="files.length > 0"
                class="grid bg-gray-100 h-full w-full overflow-auto px-6 pb-6 pt-12 grid-cols-5 gap-4">
                <template v-for="(file, index) in files">
                  <div class="text-center">
                    <div
                      :class="
                        checkSelected(file)
                          ? 'border-2 border-indigo-500 ring-2 ring-offset-1 ring-indigo-200'
                          : 'border-2 border-transparent'
                      "
                      class="file-thumbnail"
                      @click="toggle(file)">
                      <img
                        v-if="
                          ['JPG', 'JPEG', 'PNG', 'GIF'].includes(
                            file.extension.toUpperCase()
                          )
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
                    <el-tooltip
                      :show-after="500"
                      class="box-item"
                      effect="dark"
                      :content="file.name"
                      placement="top">
                      <h2
                        class="mt-2 text-sm text-medium mb-0 min-h-[40px] line-clamp-2">
                        {{ file.name }}
                      </h2>
                    </el-tooltip>
                    <small class="text-gray-500 uppercase">{{
                      file.extension
                    }}</small>
                  </div>
                </template>
              </div>
              <div
                v-if="selected.length > 0"
                class="w-[420px] border-t relative border-gray-100 h-full flex flex-col overflow-auto">
                <div class="rounded-xl w-full flex-1 p-5">
                  <img
                    :src="selected[selected.length - 1].url"
                    alt=""
                    class="bg-gray-100 rounded-xl" />
                  <div class="mt-4">
                    <h2 class="mt-2 mb-0">
                      {{ selected[selected.length - 1].name }}
                    </h2>
                  </div>
                </div>
                <div
                  class="absolute bg-white bottom-0 left-0 right-0 flex items-center p-5 gap-5">
                  <span
                    @click="showDelete(selected[selected.length - 1])"
                    target="_blank"
                    download
                    class="flex-1 flex flex-col text-center text-xs text-red-500 font-medium cursor-pointer">
                    <app-icon name="trash" class="text-lg"></app-icon>
                    <span class="line-clamp-1">{{ $t("delete") }}</span>
                  </span>
                  <a
                    :href="selected[selected.length - 1].url"
                    target="_blank"
                    download
                    class="flex-1 flex flex-col text-center text-xs text-gray-500 font-medium">
                    <app-icon name="download" class="text-lg"></app-icon>
                    <span class="line-clamp-1">{{ $t("download") }}</span>
                  </a>
                  <span
                    @click="showForm(selected[selected.length - 1])"
                    class="flex-1 flex flex-col text-center text-xs text-gray-500 font-medium cursor-pointer">
                    <app-icon name="edit" class="text-lg"></app-icon>
                    <span class="line-clamp-1">{{ $t("edit") }}</span>
                  </span>
                  <span
                    @click="send(selected[selected.length - 1])"
                    class="flex-1 flex flex-col text-center text-xs text-indigo-500 font-medium cursor-pointer">
                    <app-icon name="check-circle" class="text-lg"></app-icon>
                    <span class="line-clamp-1">{{ $t("select") }}</span>
                  </span>
                </div>
              </div>
            </div>
          </template>
        </template>
      </template>
      <template v-else>
        <div class="px-20">
          <app-file
            ref="files"
            @select-change="uploadFiles"
            :multiple="true"
            v-model="form.files"></app-file>
        </div>
      </template>
    </div>
    <template v-if="errors.length > 0" #footer>
      <app-information v-model="errors" class="m-6"></app-information>
    </template>
  </Modal>
  <Fuller :remove-padding="true" v-model="previewVisible">
    <div
      v-if="selected.length > 0"
      class="h-screen relative w-full flex items-center bg-black justify-center">
      <div class="w-auto">
        <img
          v-if="
            ['JPG', 'JPEG', 'PNG', 'GIF'].includes(
              selected[selected.length - 1].extension.toUpperCase()
            )
          "
          class="w-full max-h-screen max-w-full h-full object-cover"
          :src="selected[selected.length - 1].url"
          alt="" />
        <embed
          v-else-if="
            ['PDF'].includes(
              selected[selected.length - 1].extension.toUpperCase()
            )
          "
          :src="selected[selected.length - 1].url"
          class="h-screen relative w-screen" />
        <app-icon
          type="duotone"
          v-else
          name="file"
          class="text-gray-500 text-[128px]"></app-icon>
      </div>
      <div class="absolute flex justify-center left-0 bottom-0 right-0 p-6">
        <app-information v-model="deleteErrors"></app-information>
        <div class="rounded-full bg-gray-900 flex items-center px-6 py-4 gap-5">
          <a
            :href="selected[selected.length - 1].url"
            target="_blank"
            download
            class="text-indigo-500 font-medium">
            <app-icon name="download" class="mr-2"></app-icon>
            {{ $t("download") }}
          </a>
          <span
            @click="showDelete(selected[selected.length - 1])"
            target="_blank"
            download
            class="text-red-500 font-medium cursor-pointer">
            <app-icon name="trash" class="mr-2"></app-icon>
            {{ $t("delete") }}
          </span>
        </div>
      </div>
    </div>
  </Fuller>
  <Confirm v-model="deleteConfirmVisible" @confirm="deleteFile"></Confirm>
  <Modal size="small" v-model="fileFormVisible">
    <template #header>
      <div class="p-5">
        <app-title
          icon="image"
          :description="$t('component.file_manager.update_file_description')"
          >{{ $t("component.file_manager.update_file") }}</app-title
        >
      </div>
    </template>
    <div class="p-5">
      <app-form-row
        :label="$t('view.file.name')"
        :description="$t('view.file.name_description')">
        <el-input v-model="fileForm.name"></el-input>
      </app-form-row>
      <app-form-row
        :label="$t('view.file.description')"
        :description="$t('view.file.description_description')">
        <el-input v-model="fileForm.description"></el-input>
      </app-form-row>
    </div>
    <template #footer>
      <div class="p-5">
        <app-button
          size="lg"
          :loading="loading"
          :fulled="true"
          @click="saveFile"
          >{{ $t("save") }}</app-button
        >
      </div>
    </template>
  </Modal>
</template>
<script>
import Modal from "@/components/app/Modal.vue";
import Fuller from "@/components/app/Fuller.vue";
import Confirm from "@/components/app/Confirm.vue";
import moment from "moment";

export default {
  components: {
    Modal,
    Fuller,
    Confirm,
  },
  props: {
    modelValue: {
      required: true,
      default: [],
    },
    multiple: {
      required: false,
      default: true,
    },
    preview: {
      required: false,
      default: false,
    },
  },
  data() {
    return {
      shortcuts: [
        {
          text: this.$t("today"),
          value: () => {
            const start = moment().format("YYYY-MM-DD 00:00:00");
            const end = moment().format("YYYY-MM-DD 23:59:59");
            return [start, end];
          },
        },
        {
          text: this.$t("this_week"),
          value: () => {
            const start = moment()
              .startOf("isoWeek")
              .format("YYYY-MM-DD 00:00:00");
            const end = moment().endOf("isoWeek").format("YYYY-MM-DD 23:59:59");
            return [start, end];
          },
        },
        {
          text: this.$t("this_month"),
          value: () => {
            const start = moment()
              .startOf("month")
              .format("YYYY-MM-DD 00:00:00");
            const end = moment().endOf("month").format("YYYY-MM-DD 23:59:59");
            return [start, end];
          },
        },
        {
          text: this.$t("this_year"),
          value: () => {
            const start = moment()
              .startOf("year")
              .format("YYYY-MM-DD 00:00:00");
            const end = moment().endOf("year").format("YYYY-MM-DD 23:59:59");
            return [start, end];
          },
        },
        {
          text: this.$t("all"),
          value: () => {
            return [];
          },
        },
      ],
      saveFileloading: false,
      fileFormVisible: false,
      fileForm: {},
      deleteConfirmVisible: false,
      previewFile: null,
      previewVisible: false,
      errors: [],
      form: {
        files: [],
      },
      filters: {
        created_at: [],
        extension: null,
      },
      deleteErrors: [],
      deleteLoading: false,
      upload: false,
      files: [],
      visible: false,
      loading: false,
      uploadLoading: false,
      selected: [],
    };
  },
  created() {
    setTimeout(() => {
      this.setSelected(this.modelValue);
    }, 0);
  },
  methods: {
    clearSelected() {
      this.selected = [];
    },
    checkSelected(file) {
      return this.selected.findIndex((item) => item.id == file.id) != -1;
    },
    select(value) {
      if (this.multiple) this.selected.push(value);
      else this.selected = [value];
    },
    remove(file) {
      this.selected = this.selected.filter((item) => item.id != file.id);
    },
    toggle(file) {
      if (this.checkSelected(file)) {
        this.remove(file);
      } else {
        this.select(file);
      }
    },
    send(value) {
      this.emitter();
      this.hideVisible();
    },
    emitter() {
      this.$emit(
        "update:modelValue",
        this.multiple ? this.selected : this.selected[0]
      );
      this.$emit("change", this.multiple ? this.selected : this.selected[0]);
    },
    showDelete(file) {
      this.previewFile = file;
      this.deleteConfirmVisible = true;
    },
    setFilter(type, value) {
      this.filters[type] = value;
      this.getFiles();
    },
    showForm(form) {
      this.fileFormVisible = true;
      this.fileForm = { ...form };
    },
    saveFile() {
      this.saveFileloading = true;
      this.$api.put(
        "file-manager/" + this.fileForm.id,
        this.fileForm,
        (response) => {
          let fileIndex = this.files.findIndex(
            (item) => item.id == this.fileForm.id
          );
          this.files[fileIndex] = response.data.data;
          this.selected[this.selected.length - 1] = response.data.data;
          this.fileForm = {};
          this.errors = [];
          this.fileFormVisible = false;
          this.saveFileloading = false;
        },
        (code, errors) => {
          this.errors = errors;
          this.saveFileloading = false;
        }
      );
    },
    removeFile(file) {
      this.selected = this.selected.filter((item) => item.id != file.id);
      this.emitter();
    },
    getFiles() {
      this.loading = true;
      this.$api.get(
        "file-manager",
        this.filters,
        (response) => {
          this.files = response.data.data;
          this.loading = false;
          this.errors = [];
        },
        (code, errors) => {
          this.loading = false;
          this.errors = errors;
        }
      );
    },
    deleteFile() {
      this.deleteLoading = true;
      this.$api.delete(
        "file-manager/" + this.previewFile.id,
        {},
        () => {
          let index = this.files.findIndex(
            (item) => item.id == this.previewFile.id
          );
          if (index != -1) {
            this.files.splice(index, 1);
            this.previewVisible = false;
          }
          this.deleteErrors = [];
          this.deleteLoading = false;
        },
        (code, errors) => {
          this.deleteErrors = errors;
          this.deleteLoading = false;
        }
      );
    },
    setActive(file) {
      this.deleteErrors = [];
      this.previewFile = file;
    },
    showPreview(file) {
      this.deleteErrors = [];
      this.previewFile = file;
      this.previewVisible = true;
    },
    hidePreview() {
      this.previewVisible = false;
    },
    uploadFiles() {
      this.uploadLoading = true;
      this.hideUpload();
      this.$api.multipart(
        "post",
        "file-manager",
        this.form,
        (response) => {
          this.files = [...this.files, ...response.data.data];
          this.uploadLoading = false;
          this.errors = [];
        },
        (code, errors) => {
          this.showUpload();
          this.uploadLoading = false;
          this.errors = errors;
        }
      );
    },
    showUpload() {
      this.showVisible();
      this.form.files = [];
      this.errors = [];
      this.upload = true;
    },
    hideUpload() {
      this.upload = false;
    },
    showVisible() {
      this.setSelected(this.modelValue);
      this.upload = false;
      this.visible = true;
    },
    hideVisible() {
      this.visible = false;
    },
    setSelected(value) {
      this.selected = this.multiple ? [...value] : value ? [value] : [];
    },
  },
};
</script>
<style>
.file-thumbnail {
  @apply w-full flex items-center cursor-pointer justify-center overflow-hidden aspect-square rounded-xl bg-white shadow-sm !important;
}
</style>
