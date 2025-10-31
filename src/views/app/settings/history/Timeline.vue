<template>
  <Teleport to="body">
    <Modal :scrollable="false" size="large" v-model="visible">
      <div class="flex h-full bg-gray-50">
        <div v-if="listView" class="w-64 pt-5 h-full overflow-auto pl-5">
          <div
            class="uppercase font-medium mb-2 text-xs tracking-wider text-gray-500"
          >
            {{ $t("view.history.timeline") }}
          </div>
          <ul>
            <template :key="history.created_at" v-for="history in histories">
              <li
                @click="setActive(history)"
                :class="
                  history.created_at == active?.created_at
                    ? 'bg-white shadow-lg shadow-gray-200'
                    : ''
                "
                class="flex space-x-3 px-4 py-3 rounded-l-lg cursor-pointer"
              >
                <div class="w-auto">
                  <app-avatar :user="history.user"></app-avatar>
                </div>
                <div class="flex-1 flex flex-col">
                  <h2 class="font-medium text-sm capitalize">
                    {{
                      history.user
                        ? history.user.first_name + " " + history.user.last_name
                        : $t("system")
                    }}
                  </h2>
                  <small class="text-gray-500">
                    <app-text-date
                      type="created"
                      :text="history.created_at"
                    ></app-text-date>
                  </small>
                </div>
              </li>
            </template>
          </ul>
        </div>
        <div class="flex flex-col flex-1 h-full bg-white relative">
          <div class="h-auto shadow-xl shadow-gray-100 p-5" v-if="active">
            <app-title
              @back="active = null"
              :with-back="active ? true : false"
              :icon="active ? 'user' : 'timeline'"
            >
              {{
                active.user
                  ? active.user.first_name + " " + active.user.last_name
                  : $t("system")
              }}</app-title
            >
            <div class="py-5 flex space-x-5">
              <div class="flex-1 flex space-x-3">
                <div class="w-auto">
                  <app-avatar :size="44" :user="active.user"></app-avatar>
                </div>
                <div class="flex-1 flex flex-col">
                  <h2 class="font-medium text-sm capitalize">
                    {{
                      active.user
                        ? active.user.first_name + " " + active.user.last_name
                        : $t("system")
                    }}
                  </h2>
                  <small class="text-gray-500">
                    <app-badge class="mr-3" type="text">
                      {{
                        $api.getEnumByID("history_action", active.action).string
                      }}
                    </app-badge>
                    <app-badge class="mr-3" type="text" prefix-icon="calendar">
                      <app-text-date
                        type="created"
                        :text="active.created_at"
                      ></app-text-date>
                    </app-badge>
                    <app-badge class="mr-3" type="text" prefix-icon="globe">
                      {{ active.ip_address }}
                    </app-badge>
                  </small>
                </div>
              </div>
              <div class="w-auto"></div>
              <div class="w-auto"></div>
            </div>
            <div class="flex overflow-auto">
              <div
                class="flex-1 uppercase font-medium text-xs tracking-wider text-gray-500"
              >
                {{ $t("view.history.before") }}
              </div>
              <div
                class="flex-1 uppercase font-medium text-xs tracking-wider text-gray-500"
              >
                {{ $t("view.history.after") }}
              </div>
            </div>
          </div>
          <div class="flex-1 flex flex-col overflow-auto">
            <div class="flex-1 flex">
              <template v-if="active">
                <div class="flex-1 border-r border-dashed border-gray-100 p-5">
                  <app-empty
                    :title="$t('view.history.before_title')"
                    :description="$t('view.history.before_description')"
                    v-if="active.original.length == 0"
                  ></app-empty>
                  <template v-else>
                    <template
                      v-for="(value, key) in active.original"
                      :key="key"
                    >
                      <app-label
                        :label="key.replaceAll('_', ' ')"
                        :text="value"
                      ></app-label>
                    </template>
                  </template>
                </div>
                <div class="flex-1 p-5">
                  <template :key="key" v-for="(value, key) in active.changes">
                    <app-label
                      :label="key.replaceAll('_', ' ')"
                      :text="value"
                    ></app-label>
                  </template>
                </div>
              </template>
              <template v-else>
                <div class="h-full flex flex-1 items-center justify-center">
                  <app-empty></app-empty>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  </Teleport>
  <div
    @click="show()"
    class="flex max-w-64 space-x-3 mr-3 cursor-pointer"
    v-if="histories.length > 0"
  >
    <div class="flex flex-col text-right max-w-[200px]">
      <h2 class="font-medium text-xs line-clamp-1 capitalize">
        {{ $api.getEnumByID("history_action", histories[0].action).string }}
      </h2>
      <small class="text-gray-500 line-clamp-1 block -mt-0.5"
        ><app-text-date
          :text="histories[0].completed_at || histories[0].created_at"
        ></app-text-date
      ></small>
    </div>
    <div
      class="flex"
      :style="
        'width: ' +
        (36 + (histories.length < 4 ? histories.length - 1 : 3) * 6) +
        'px'
      "
    >
      <template v-for="(activity, index) in histories" :key="index">
        <div :style="'z-index: ' + (10 - index)" v-if="index < 3" class="-mr-6">
          <app-avatar
            class="border-white border-2"
            :user="activity.user"
          ></app-avatar>
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import module from "./module";
import Modal from "@/components/app/Modal";

export default {
  components: {
    Modal,
  },
  props: {
    ownerType: {
      required: true,
    },
    ownerSource: {
      required: true,
    },
    ownerId: {
      required: true,
    },
    listView: {
      required: false,
      default: true,
    },
  },
  data() {
    return {
      visible: false,
      active: null,
      histories: [],
      listview: true,
    };
  },
  created() {
    this.getHistories();
  },
  methods: {
    show(form = null) {
      if (form) {
        this.active = form;
      }
      this.visible = true;
    },
    hide() {
      this.visible = false;
    },
    setActive(active) {
      this.active = active;
    },
    getHistories() {
      if (!this.listView) return;
      this.loading = true;
      this.$api.get(
        `${this.ownerSource}/${this.ownerId}/histories`,
        {},
        (response) => {
          this.histories = response.data.data;
          this.errors = [];
          this.loading = false;
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
        }
      );
    },
  },
};
</script>
