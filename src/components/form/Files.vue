<template>
  <div
    v-if="files.length > 5"
    class="rounded-lg p-2 text-center text-sm bg-red-50 text-red-600">
    {{ $t("file_alert") }}
  </div>
  <div class="mt-4">
    <div
      class="text-center group-scope inline-block w-32 mr-3 mb-3"
      :key="file[name]"
      v-for="file in files">
      <div
        class="overflow-hidden relative mb-1 bg-white dark:bg-dark-900 border border-gray-100 rounded-xl"
        style="padding-top: 100%">
        <div
          class="absolute top-0 left-0 bottom-0 right-0 flex items-center justify-center">
          <el-image
            v-if="file[type].split('/')[0] == 'image'"
            :preview-src-list="[file[url]]"
            :src="file[url]">
            <template #error>
              <app-icon name="file-exclamation"></app-icon>
            </template>
          </el-image>
          <div class="uppercase" v-else>
            <app-icon name="file"></app-icon>
            <span class="block">{{ file[type].split("/")[1] }}</span>
          </div>
        </div>
      </div>
      <div :class="action ? 'block group-scope-hover:hidden' : ''" class="h-12">
        <h6 class="truncate font-medium text-gray-900 dark:text-dark-50">
          {{ file[name] }}
        </h6>
        <span class="text-gray-500 truncate">
          {{ (file[size] / 1024 / 1024).toFixed(2) }}Mb
        </span>
        <span v-if="mode == 'preview'" class="block truncate">
          <a
            v-if="mode == 'preview'"
            :href="file.url"
            target="_blank"
            class="font-medium text-xs flex gap-1 items-center text-indigo-500"
            download>
            <span
              >{{ $t("download")
              }}<app-icon class="ml-2" name="download"></app-icon
            ></span>
          </a>
        </span>
      </div>
      <div
        class="h-12 flex flex-col items-center justify-center"
        :class="action ? 'hidden group-scope-hover:block' : ''">
        <a
          v-if="mode == 'preview'"
          :href="file.url"
          target="_blank"
          class="font-medium text-xs flex gap-1 items-center text-indigo-500"
          download>
          <span class="block">{{ $t("download") }}</span>
          <app-icon name="download"></app-icon>
        </a>
        <a
          v-else
          @click="$emit('remove', file.name)"
          href="javascript:"
          :href="file.url"
          class="font-medium text-xs flex gap-1 items-center text-red-500">
          <span class="block">{{ $t("delete") }}</span>
          <app-icon name="trash"></app-icon>
        </a>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    files: {
      required: true,
      default: false,
    },
    action: {
      required: false,
      default: true,
    },
    mode: {
      required: false,
      default: "preview",
    },
    type: {
      required: false,
      default: "type",
    },
    url: {
      required: false,
      default: "url",
    },
    extention: {
      required: false,
      default: "extention",
    },
    name: {
      required: false,
      default: "name",
    },
    size: {
      required: false,
      default: "size",
    },
  },
  data() {
    return {};
  },
};
</script>
