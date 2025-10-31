<template>
  <app-information v-model="errors"></app-information>
  <div class="mb-6" v-if="Object.keys(filters).length > 0">
    <TableSmartSearch
      @filter-change="handleChangeSmartTable"
      ref="tableSmartSearch"
      :default-filters="filters"
    ></TableSmartSearch>
  </div>
  <div v-if="loading">
    <app-skeleton></app-skeleton>
  </div>
  <div
    :class="[
      type == 'grid'
        ? 'grid grid-cols-1 sm:grid-cols-2 xl:' +
          gridClasses[cols] +
          ' ' +
          gapClasses[gap]
        : '',
      type == 'flexibleFavorite'
        ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:' +
          gridClasses[cols] +
          ' ' +
          gapClasses[gap]
        : '',
      flexibleCreditCards == true ? 'app-flexible-credit-cards grid' : '',
      flexibleCols == true
        ? '!grid !grid-cols-1 sm:!grid-cols-2 xl:!grid-cols-2 2xl:!grid-cols-3'
        : '',
    ]"
    v-else
  >
    <slot name="prepend"></slot>
    <template
      v-if="items.length > 0"
      v-for="(item, index) in items"
      :key="index"
      @click="$emit('click', item)"
    >
      <slot :row="item"></slot>
    </template>
    <slot name="suffix"></slot>
  </div>
  <div
    v-if="pagination && !loading && meta.per_page * meta.page + 1 < meta.total"
    class="text-center mt-3"
  >
    <app-button
      @click="loadMore"
      color="default"
      :disabled="loading"
      suffix-icon="refresh"
    >
      {{ $t("load_more") }}
    </app-button>
  </div>
  <template v-if="items.length == 0 && !loading">
    <app-empty
      :title="emptyTitle"
      :image="emptyImage"
      :icon="emptyIcon"
      :description="emptyDescription"
    >
      <slot name="action"></slot>
    </app-empty>
  </template>
</template>
<script>
import TableSmartSearch from "./TableSmartSearch.vue";
export default {
  components: {
    TableSmartSearch,
  },
  emits: ["list-load", "click"],
  props: {
    filters: {
      required: false,
      default: () => {
        return {};
      },
    },
    class: {
      required: false,
      default: "",
    },
    type: {
      required: false,
      default: "list",
    },
    cols: {
      required: false,
      default: 3,
    },
    gap: {
      required: false,
      default: 6,
    },
    url: {
      required: true,
      default: "",
    },
    queryParams: {
      required: false,
      default: {},
    },
    emptyTitle: {
      required: false,
      default: false,
    },
    emptyDescription: {
      required: false,
      default: false,
    },
    emptyIcon: {
      required: false,
      default: "face-frown",
    },
    emptyImage: {
      required: false,
      default: false,
    },
    pagination: {
      required: false,
      default: true,
    },
    perPage: {
      required: false,
      default: 15,
    },
    flexibleCols: {
      required: false,
      default: false,
    },
    flexibleCreditCards: {
      required: false,
      default: false,
    },
  },
  data() {
    return {
      items: [],
      errors: [],
      loading: false,
      cacheFilters: {},
      meta: {},
      gridClasses: {
        1: "grid-cols-1",
        2: "grid-cols-2",
        3: "grid-cols-3",
        4: "!grid-cols-4",
        5: "grid-cols-5",
        6: "grid-cols-6",
      },
      gapClasses: {
        1: "gap-1",
        2: "gap-2",
        3: "gap-3",
        4: "gap-4",
        5: "gap-5",
        6: "gap-6",
      },
    };
  },
  created() {
    this.refresh();
  },
  methods: {
    handleChangeSmartTable(filters) {
      this.meta = {
        page: 1,
        per_page: this.perPage,
        total: 0,
      };
      this.cacheFilters = filters;
      this.getItems(filters);
    },
    refresh() {
      this.items = [];
      this.errors = [];
      this.getItems(this.$api.prepareFilters(this.cacheFilters));
    },
    loadMore() {
      this.meta.page = this.meta.page + 1;
      this.getItems(false);
    },
    getItems(filters = {}) {
      if (filters) this.items = [];
      else {
        filters = {};
      }
      let prepareFilters =
        Object.keys(filters).length > 0
          ? this.$api.prepareFilters(filters)
          : this.$api.prepareFilters(this.filters);
      this.loading = true;
      this.$api.get(
        this.url,
        { ...prepareFilters, ...this.queryParams, ...this.meta },
        (response) => {
          this.items = [...this.items, ...response.data.data];
          if (this.pagination) {
            this.meta = {
              per_page: response.data.meta.per_page,
              page: response.data.meta.current_page,
              total: response.data.meta.total,
            };
          }
          this.errors = [];
          this.loading = false;
          this.$emit("list-load", this.items);
          this.$forceUpdate();
        },
        (code, errors) => {
          this.loading = false;
          this.errors = errors;
        }
      );
    },
    addItems(items, position = "end", keepPerPage = true) {
      if (position === "start") {
        this.items.unshift(...items.reverse());
      } else {
        this.items.push(...items);
      }
      if (keepPerPage) {
        this.items = this.items.slice(0, this.perPage - 1);
      }
      this.$forceUpdate();
    },
    mapItems(callback) {
      this.items = callback(this.items);
      this.$forceUpdate();
    },
  },
};
</script>

<style>
@media only screen and (min-width: 300px) {
  .app-flexible-credit-cards {
    @apply grid-cols-1;
  }
}
@media only screen and (min-width: 640px) {
  .app-flexible-credit-cards {
    @apply grid-cols-2;
  }
}
@media only screen and (min-width: 1024px) {
  .app-flexible-credit-cards {
    @apply grid-cols-2;
  }
}
@media only screen and (min-width: 1280px) {
  .app-flexible-credit-cards {
    @apply grid-cols-1 !important;
  }
}
@media only screen and (min-width: 1340px) {
  .app-flexible-credit-cards {
    @apply grid-cols-2 !important;
  }
}
@media only screen and (min-width: 1650px) {
  .app-flexible-credit-cards {
    @apply grid-cols-3 !important;
  }
}
</style>
