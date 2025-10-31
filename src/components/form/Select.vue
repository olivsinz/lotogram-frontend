<template>
  <div class="d-block">
    <app-information v-if="!hideErrors" v-model="errors"></app-information>
    <el-select
      v-if="type == 'select'"
      v-model="selected"
      :multiple="multiple"
      :filterable="filterable"
      remote
      reserve-keyword
      :placeholder="placeholder"
      :remote-method="getItems"
      :loading="loading"
      :allow-create="allowCreate"
      :value-key="valueType === 'object' ? 'id' : null">
      <el-option
        v-for="(item, key) in items"
        :key="key"
        :value="valueType === 'object' ? item : item.id"
        :label="getLabel(item)">
        <slot :row="item"></slot>
      </el-option>
    </el-select>
    <div v-else>
      <div @click="openModal">
        <slot name="reference"></slot>
      </div>
      <Modal
        v-model="modalVisible"
        @open="$emit('modal-open')"
        @close="$emit('modal-close')"
        size="medium">
        <template #header>
          <div class="p-5 border-b border-gray-100 dark:border-dark-700">
            <app-title>{{ modalTitle }}</app-title>
          </div>
          <app-information v-model="modalErrors"></app-information>
          <slot name="modalcontent"></slot>
          <div v-if="modalItemsVisible" class="px-5 mt-5 pb-1">
            <TableSmartSearch
              :remember="false"
              ref="selectSearch"
              :default-filters="cacheFilter"
              @filter-change="getItemsWithFilter"></TableSmartSearch>
          </div>
          <div
            v-if="modalItemsVisible"
            :class="
              [
                multiple && this.selected.length > 0
                ? 'opacity-100 max-h-auto'
                : 'opacity-0 max-h-0 h-0',
                overflow 
                ? 'overflow-auto h-16'
                : 'overflow-hidden', 
              ]
            "
            class="transition-all duration-300 px-4 pt-4 pb-2 border-b border-gray-100 dark:border-dark-700">
            <template v-if="multiple && this.selected.length > 0">
              <app-badge
                class="ml-2 mb-2 cursor-pointer"
                @click="removeItem(item)"
                suffix-icon="times"
                v-for="item in selected">
                <slot :row="item"></slot>
              </app-badge>
              <app-badge
                v-if="multiple && this.selected.length > 0"
                color="danger"
                class="ml-2 mb-2 cursor-pointer"
                @click="unSelectAll()"
                suffix-icon="times">
                {{ $t("unselect_all") }}
              </app-badge>
            </template>
          </div>
        </template>
        <div class="p-6" v-if="modalItemsVisible">
          <app-skeleton v-if="loading"></app-skeleton>
          <div v-else-if="items.length > 0">
            <div
              class="flex mb-4 items-center"
              v-for="(item, key) in items"
              :key="key">
              <div class="flex-1 font-medium">
                <slot :row="item"></slot>
              </div>
              <div class="w-auto">
                <app-button
                  v-if="!isSelected(item)"
                  type="secondary"
                  suffix-icon="check"
                  @click="selectItem(item)">
                  {{ $t("select") }}
                </app-button>
                <app-button
                  v-else
                  @click="removeItem(item)"
                  suffix-icon="check">
                  {{ $t("selected") }}
                </app-button>
              </div>
            </div>
          </div>
          <app-empty v-else></app-empty>
        </div>
        <template v-if="this.multiple" #footer>
          <div class="flex p-5 bg-gray-50 dark:bg-dark-800">
            <div class="flex items-center flex-grow">
              <div v-if="modalItemsVisible">
                <div
                  class="inline-block ml-3 text-xs font-medium text-gray-500 dark:text-dark-400"
                  v-if="selected && selected.length">
                  {{ $t("x_items_selected").replace("%d", selected.length) }}
                </div>
              </div>
            </div>
            <div class="w-auto">
              <app-button
                size="lg"
                @click="
                  $emit(
                    'modal-confirm',
                    $event,
                    () => {
                      closeModal(true);
                    },
                    (err) => {
                      this.modalErrors = err;
                    }
                  )
                "
                >{{ modalSaveButtonText }}</app-button
              >
            </div>
          </div>
        </template>
      </Modal>
    </div>
  </div>
</template>
<script>
import Modal from "../../components/app/Modal.vue";
import TableSmartSearch from "../app/TableSmartSearch.vue";
import { userModalFilter } from "../../constans/filters";

export default {
  components: { Modal, TableSmartSearch },
  props: {
    type: { required: false, default: "select" },
    filter: { required: false, default: {} },
    filterable: { required: false, default: true },
    hideErrors: { required: false, default: false },
    modelValue: { required: true },
    multiple: { required: false, default: false },
    source: { required: true },
    placeholder: { required: false },
    label: { required: false, default: ["id"] },
    allowCreate: { required: false, default: false },
    valueType: { required: false, default: "object" }, //object, string, number
    valueKey: { required: false, default: "id" },
    modalButtonText: { required: false },
    modalItemsVisible: { required: false, default: true },
    resetFiltersOnModalClose: { required: false, default: false },
    overflow: {requred: false, default: false},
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
      cacheFilter: {},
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
      if (!status && this.resetFiltersOnModalClose) {
        this.$refs.selectSearch && this.$refs.selectSearch.clearFilters();
        this.getItemsWithFilter({});
        this.unSelectAll();
        this.modalErrors = [];
      }
    },
  },
  created() {
    this.refresh();
    this.cacheFilter =
      Object.keys(this.filter).length > 0
        ? JSON.parse(JSON.stringify(this.filter))
        : JSON.parse(JSON.stringify(userModalFilter));
  },
  methods: {
    refresh() {
      this.filters = JSON.parse(JSON.stringify(this.filter));
      this.getItems();
    },
    openModal() {
      this.$emit("modal-open");
      this.modalVisible = true;
    },
    closeModal(confirm) {
      if (confirm) {
        this.$emit("select-change");
      } else {
        this.$emit("modal-close");
      }
      this.modalVisible = false;
    },
    selectItem(item) {
      if (this.multiple) {
        if (!this.isModelValueArray()) {
          this.selected = [];
        }
        this.selected.push(item);
      } else {
        this.selected = item;
        this.closeModal();
      }
    },
    removeItem(item) {
      this.selected =
        this.multiple && this.isModelValueArray()
          ? this.selected.filter((i) => i !== item)
          : this.emptyModelValueByType();
    },
    unSelectAll() {
      this.selected = this.emptyModelValueByType();
    },
    isSelected(item) {
      return this.isModelValueArray()
        ? this.selected.find((i) => i === item)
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
    getItems(searchKey = null) {
      this.loading = true;
      this.parameters.name = searchKey;
      this.parameters.per_page = 1000;
      this.$api.get(
        this.source,
        { ...this.parameters, ...this.queryParams, ...this.activeFilters },
        (response) => {
          this.items = response.data.data;
          this.loading = false;
          this.firstLoad = false;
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
