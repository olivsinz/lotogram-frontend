<template>
  <app-list ref="ratings" :url="url" :filters="filters">
    <template v-slot="scope">
      <div class="rounded-xl border border-gray-100 p-6 mb-5 break-word">
        <div class="flex">
          <div class="w-auto">
            <div class="flex gap-2.5 items-center">
              <div class="w-auto">
                <app-avatar :user="scope.row.rated_by"></app-avatar>
              </div>
              <div class="flex-1">
                <h2 class="text-sm">{{ scope.row.rated_by.name }}</h2>
                <small class="text-gray-500 mt-0 sub-item">
                  <app-badge type="text" prefix-icon="calendar">
                    <app-text-date
                      type="created"
                      :text="scope.row.created_at"></app-text-date>
                  </app-badge>
                </small>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-3 flex gap-6">
          <div class="flex-1 pt-2">
            {{ scope.row.comment }}
          </div>
          <div class="w-auto">
            <div class="flex p-3 bg-gray-100 rounded-xl gap-2.5 items-center">
              <div class="w-auto">
                <app-avatar :user="scope.row.user"></app-avatar>
              </div>
              <div class="flex-1">
                <h2 class="text-sm">{{ scope.row.user.name }}</h2>
                <small class="block -mt-0.5 text-gray-500 dark:text-dark-400">{{
                  scope.row.user.title.name
                }}</small>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-3">
          <app-label
            :label="$t('view.comment.communication_rating')"
            :text="true">
            <el-rate
              v-model="scope.row.communication_rating"
              disabled
              show-score
              score-template="{value} points" />
          </app-label>
          <app-label :label="$t('view.comment.quality_rating')" :text="true">
            <el-rate
              v-model="scope.row.quality_rating"
              disabled
              show-score
              score-template="{value} points" />
          </app-label>
          <app-label :label="$t('view.comment.time_rating')" :text="true">
            <el-rate
              v-model="scope.row.time_rating"
              disabled
              show-score
              score-template="{value} points" />
          </app-label>
        </div>
      </div>
    </template>
  </app-list>
</template>
<script>
import { myRating } from "./../../../constans/filters";

export default {
  props: {
    url: {
      required: false,
      default: "me/ratings",
    },
  },
  data() {
    return {
      service: null,
      filters: {},
      actions: {},
    };
  },
  created() {
    this.filters = myRating;
  },
  methods: {
    refresh() {
      this.$refs.ratings.refresh();
    },
    handleSelect() {},
  },
};
</script>
