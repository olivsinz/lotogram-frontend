<template>
  <div class="d-block">
    <app-information v-model="errors"></app-information>
    <div
      v-if="loading"
      class="rounded-xl px-4 cursor-pointer py-2 border border-gray-200 hover:border-indigo-500">
      {{ $t("loading") }}
    </div>
    <template v-else>
      <div class="mb-4" v-if="multiple">
        <app-badge
          class="cursor-pointer"
          prefix-icon="plus"
          @click="selectAll"
          v-if="items?.length != selected?.length">
          {{ $t("select_all") }}
        </app-badge>
        <app-badge
          class="cursor-pointer"
          prefix-icon="minus"
          @click="unSelectAll"
          v-else>
          {{ $t("unselect_all") }}
        </app-badge>
      </div>
      <div
        :class="type == 'grid' ? 'grid md:grid-cols-3 grid-cols-2 gap-4' : ''">
        <small v-if="items?.length == 0">{{ $t("not_found") }}</small>
        <template v-else v-for="item in items" :key="item.id">
          <div
            class="transition-all duration-300 px-4 cursor-pointer py-3 border border-gray-200 dark:border-dark-600 hover:!border-indigo-500 rounded-xl"
            :class="{
              'border-indigo-500 ring-2 ring-offset-2 dark:ring-offset-0 ring-indigo-200':
                isSelected(item),
              'mb-3': type == 'list',
            }"
            @click="!isSelected(item) ? selectItem(item) : removeItem(item)">
            <slot :row="item"></slot>
          </div>
        </template>
      </div>
    </template>
  </div>
</template>
<script>
export default {
  props: {
    type: { required: false, default: "grid" },
    modelValue: { required: true },
    multiple: { required: false, default: false },
    source: { required: true },
    placeholder: { required: false },
    label: { required: false, default: ["id"] },
    allowCreate: { required: false, default: false },
    valueType: { required: false, default: "object" }, //object, string, number
    valueKey: { required: false, default: "id" },
    modalButtonText: { required: false },
    resetOnClose: { required: false, default: false },
    queryParams: {
      required: false,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {
      firstLoad: true,
      searchKey: "",
      modalVisible: false,
      errors: [],
      modalErrors: [],
      items: [],
      loading: false,
      parameters: {
        per_page: 15,
        page: 1,
        q: "",
      },
      filters: {},
      activeFilters: {},
    };
  },
  computed: {
    selected: {
      get() {
        return this.modelValue;
      },
      set(value) {
        if (this.valueType === "object") {
          this.$emit("update:modelValue", value);
        } else if (this.valueType === "number") {
          this.$emit("update:modelValue", parseInt(value));
        } else {
          this.$emit("update:modelValue", value.toString());
        }
        if (!this.multiple) {
          this.$emit("select-change");
        }
      },
    },
    modalSaveButtonText() {
      return this.modalButtonText || this.$t("save");
    },
    modalTitle() {
      return this.placeholder || this.$t("select_items");
    },
  },
  watch: {
    source() {
      this.refresh();
    },
    modalVisible(status) {
      if (!status && this.resetOnClose) {
        this.$refs.selectSearch && this.$refs.selectSearch.clearFilters();
        //this.unSelectAll();
      }
    },
  },
  created() {
    this.refresh();
  },
  methods: {
    selectAll() {
      this.selected = this.items;
    },
    refresh() {
      this.getItems();
    },
    selectItem(item) {
      if (this.multiple) {
        if (!this.isModelValueArray()) {
          this.selected = [];
        }
        this.selected.push(item);
      } else {
        this.selected = item;
      }
    },
    removeItem(item) {
      console.log(item);
      this.selected =
        this.multiple && this.isModelValueArray()
          ? this.selected.filter((i) =>
              i.id && item.id ? i.id !== item.id : i !== item
            )
          : this.emptyModelValueByType();
    },
    unSelectAll() {
      this.selected = this.emptyModelValueByType();
    },
    isSelected(item) {
      return this.isModelValueArray()
        ? this.selected.find((i) => i.id === item.id)
        : this.selected === item;
    },
    isModelValueArray() {
      return this.selected instanceof Array;
    },
    emptyModelValueByType() {
      if (this.isModelValueArray()) {
        return [];
      } else if (typeof this.selected === "object") {
        return {};
      } else {
        return "";
      }
    },
    getLabel(item) {
      let labels = [];
      this.label.forEach((label) => {
        labels.push(item[label]);
      });
      return labels.join(" ");
    },
    getItemsWithFilter(filters) {
      this.activeFilters = filters;
      this.getItems();
    },
    setCheckeds(){
      this.items.forEach(item => {
        if (item.is_checked) this.selected.push(item);
      });
    },
    getItems(searchKey = null) {
      this.loading = true;
      this.parameters.name = searchKey;
      this.parameters.per_page = 50;
      this.$api.get(
        this.source,
        { ...this.parameters, ...this.queryParams, ...this.activeFilters },
        (response) => {
          this.items = response.data.data;
          this.loading = false;
          this.firstLoad = false;
          this.setCheckeds();
          this.$emit("list-load", this.items);
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
          this.firstLoad = false;
        }
      );
    },
  },
};
</script>
