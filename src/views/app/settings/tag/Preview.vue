<template>
  <app-preview
    :remove-padding="true"
    :to="'/settings/tag/' + id"
    :url="'tags/' + id"
  >
    <template v-slot="scope">
      <div
        class="flex items-center space-x-3 p-5 mb-2 border-b border-gray-100"
      >
        <div class="flex-1">
          <div>
            <div
              class="inline-flex space-x-2 rounded-full h-6 items-center px-3 bg-white border"
              :style="`border-color: ${scope.row.color}`"
            >
              <div class="w-auto">
                <app-icon
                  type="duotone"
                  :style="`color: ${scope.row.color}`"
                  name="tag"
                ></app-icon>
              </div>
              <div class="flex-1 text-sm" :style="`color: ${scope.row.color}`">
                {{ scope.row.name }}
              </div>
            </div>
            <app-status-badge
              class="ml-2"
              source="tags"
              :owner="scope.row"
              @change="scope.row.is_active = $event"
            ></app-status-badge>
          </div>
          <span class="block text-gray-500 dark:text-dark-400 mt-1">
            <app-badge
              class="mr-3"
              type="text"
              :label="scope.row.created_at"
              prefix-icon="calendar"
            >
              <app-text-date
                type="created"
                :text="scope.row.created_at"
              ></app-text-date>
            </app-badge>
            <app-badge type="text" prefix-icon="refresh">
              <app-text-date
                type="updated"
                :text="scope.row.updated_at"
              ></app-text-date>
            </app-badge>
          </span>
        </div>
      </div>
      <div class="p-5">
        <app-label
          icon="comment-alt"
          :label="$t('view.tag.description')"
          :text="scope.row.description"
        >
          {{ scope.row.description }}
        </app-label>
      </div>
    </template>
    <template #reference>
      <div
        class="inline-flex space-x-2 rounded-full h-6 items-center px-3 bg-white border"
        :style="`border-color: ${owner.color}`"
      >
        <div class="w-auto">
          <app-icon
            type="duotone"
            :style="`color: ${owner.color}`"
            name="tag"
          ></app-icon>
        </div>
        <div class="flex-1 text-xs" :style="`color: ${owner.color}`">
          {{ owner.name }}
        </div>
      </div>
    </template>
  </app-preview>
</template>
<script>
import PreviewComponentMixin from "./../../../../mixins/PreviewComponent";
import { mapGetters } from "vuex";

export default {
  data() {
    return {};
  },
  mixins: [PreviewComponentMixin],
  computed: {
    ...mapGetters(["currentUser"]),
  },
};
</script>
