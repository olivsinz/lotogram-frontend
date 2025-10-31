<template>
  <app-table
    :filters="filters"
    :endpoint="url"
    vector="history"
    :actions="actions"
    primary="title"
  >
    <el-table-column width="65px">
      <template v-slot="scope">
        <div class="flex items-center">
          <app-avatar :user="scope.row.user"></app-avatar>
        </div>
      </template>
    </el-table-column>
    <el-table-column :label="$t('name')">
      <template v-slot="scope">
        <h2
          @click="showTimeline(scope.row)"
          class="font-medium text-gray-900 cursor-pointer dark:text-dark-50"
        >
          {{
            scope.row.user
              ? scope.row.user.first_name + " " + scope.row.user.last_name
              : $t("system")
          }}
        </h2>
        <span class="text-gray-500 dark:text-dark-300 block">
          <app-badge class="mr-3" type="text" prefix-icon="microchip">
            {{ $api.getEnumByID("history_action", scope.row.action).string }}
          </app-badge>
          <app-badge class="mr-3" type="text" prefix-icon="globe">
            {{ scope.row.ip_address }}
          </app-badge>
          <app-badge class="mr-3" type="text" prefix-icon="calendar">
            <app-text-date
              type="created"
              :text="scope.row.created_at"
            ></app-text-date>
          </app-badge>
        </span>
      </template>
    </el-table-column>
  </app-table>
  <Timeline :list-view="false" ref="timeline"></Timeline>
</template>
<script>
import { historyFilter } from "@/constans/filters";
import Timeline from "./Timeline.vue";

export default {
  components: {
    Timeline,
  },
  props: {
    url: {
      required: false,
      default: "histories",
    },
    filters: {
      required: false,
      default: () => {
        return { ...historyFilter };
      },
    },
  },
  data() {
    return {
      actions: {},
    };
  },
  methods: {
    showTimeline(row) {
      this.$refs.timeline.show(row);
    },
    handleSelect() {},
  },
};
</script>
