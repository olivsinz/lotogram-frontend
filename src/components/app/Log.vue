<template>
  <div>
    <app-list
      ref="actions"
      :perPage="5"
      :url="ownerType + '/' + ownerId + '/histories'">
      <template v-slot="scope">
        <div
          class="flex items-center group mb-2 even:bg-gray-50 rounded-xl p-3">
          <div class="w-auto pr-3">
            <app-avatar :user="scope.row.user" :size="40"></app-avatar>
          </div>
          <div class="flex-1">
            <div class="flex items-center space-x-2">
              <span class="text-sm font-medium">
                {{ scope.row.user.name }}
              </span>
              <app-badge type="text" :label="types[scope.row.action].name">
              </app-badge>
            </div>
            <small class="text-gray-500 block">
              <app-text-date
                type="created"
                :text="scope.row.created_at"></app-text-date>
            </small>
          </div>
          <div
            class="w-auto flex items-center opacity-0 group-hover:opacity-100">
            <el-popover
              v-model:visible="scope.row.visible"
              trigger="click"
              placement="top"
              :width="300">
              <template #reference>
                <span
                  @click="setDetail(scope.row)"
                  class="w-6 h-6 cursor-pointer flex items-center justify-center hover:bg-gray-50 rounded-full">
                  <app-icon name="eye"></app-icon>
                </span>
              </template>
              <div class="p-5" v-if="activeHistory">
                <div class="flex items-center" v-if="activeHistory.user">
                  <div class="w-auto pr-1.5">
                    <app-avatar :user="activeHistory.user"></app-avatar>
                  </div>
                  <div class="flex-1">
                    <span
                      class="d-block font-medium text-gray-700 dark:text-dark-200 truncate">
                      {{ activeHistory.user.name }}
                    </span>
                    <span class="text-gray-500 font-normal block truncate">
                      {{ activeHistory.user.email }}
                    </span>
                  </div>
                </div>

                <div class="mt-2">
                  <template v-for="key in Object.keys(activeHistory.payload)">
                    <div class="mb-1" v-if="labels.includes(key)">
                      <small
                        class="block tracking-wider text-gray-500 dark:text-dark-400 uppercase mb-2">
                        {{ key }}
                      </small>
                      <div
                        class="font-medium text-gray-700 dark:text-dark-200 text-sm flex">
                        {{ activeHistory.payload[key] }}
                      </div>
                    </div>
                  </template>
                </div>
                <small class="text-gray-500 font-normal d-block mb-3 mt-2">
                  {{ $t("component.log.description_start") }}
                  <app-icon name="edit" class="mx-1"></app-icon>
                  {{ $t("component.log.description_end") }}
                </small>
                <div
                  class="mt-2 text-right text-xs text-gray-700 dark:text-dark-200">
                  <app-icon class="mr-1" name="globe"></app-icon>
                  {{ activeHistory.ip_address }}
                </div>
              </div>
            </el-popover>
          </div>
        </div>
      </template>
    </app-list>
  </div>
</template>
<script>
import Modal from "./Modal";
import { diff } from "deep-object-diff";

export default {
  components: {
    Modal,
  },
  props: {
    ownerType: {
      required: true,
    },
    ownerId: {
      required: true,
    },
    labels: {
      required: true,
    },
  },
  data() {
    return {
      types: {
        update: {
          name: this.$t("component.log.update"),
          icon: "edit",
        },
        store: {
          name: this.$t("component.log.store"),
          icon: "circle-plus",
        },
        destroy: {
          name: this.$t("component.log.destroy"),
          icon: "trash",
        },
      },
      activeHistory: false,
      modalVisible: false,
      showDetail: false,
    };
  },
  created() {},
  methods: {
    setDetail(item) {
      this.activeHistory = item;
      this.showDetail = true;
    },
    diff,
  },
};
</script>
<style>
.record-line:first-child {
  border-top: 0 !important;
}
.bg-soft {
  background: #fafafa;
}
.el-dialog.app-modal-large {
  width: 80%;
  transition: 0.5s;
  height: calc(90vh - 64px) !important;
}

.app-modal.app-modal-no-footer .el-dialog__body {
  height: calc(90vh - 64px) !important;
  overflow: hidden;
  padding: 0;
}

.app-modal-scrollable:first-child {
  border-right: 1px solid #fafafa;
  padding-right: 20px;
}

.app-modal-scrollable:last-child {
  padding-left: 20px;
}

.app-modal-scrollable {
  height: calc(90vh - 68px) !important;
  overflow-y: auto;
  padding: 15px 30px;
}

.app-log .tl-content {
  width: 100%;
  padding-left: 10px;
  border-left: 3px solid transparent;
  margin-bottom: 3px;
}

.app-log .tl-content:hover {
  border-radius: 8px;
  background: #fafafa;
  cursor: pointer;
  transition: 0.3s;
  padding-left: 20px;
  margin-left: 5px;
}

.app-log .tl-content-active {
  border-radius: 8px;
  background: #fafafa;
  cursor: pointer;
  transition: 0.3s;
  padding-left: 20px;
  margin-left: 5px;
  border-left: 3px solid #006bec;
}

.app-log .tl-content:hover .tl-active-right {
  opacity: 1;
}

.app-log .tl-active-right {
  transition: 0.5s;
  position: absolute;
  top: 30px;
  right: 10px;
  opacity: 0;
}
.bg-dark .app-modal-scrollable:first-child {
  border-right: 1px solid #333539;
}
.bg-dark .tl-content:hover {
  background: #1f2124;
}
.bg-dark .bg-soft {
  background: #1f2124;
}
.bg-dark .tl-content-active {
  background: #1f2124;
}
</style>
