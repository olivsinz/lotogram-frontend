<template>
  <div
    class="relative flex flex-wrap gap-2 md:gap-3"
    v-if="show && !isFiltersEmpty">
    <div
      :class="['select'].includes(filter.valueType) ? 'md:w-auto' : 'md:flex-1'"
      class="w-full md:rounded-none"
      :style="smartFilterShadow"
      v-for="(filter, index) in primaryFilters"
      :key="index">
      <TableFilterInput
        v-if="filter.valueType != 'select' || compact"
        @update:modelValue="setChange"
        :options="filter.options"
        :type="filter.valueType"
        v-model="filter.value"></TableFilterInput>
      <div
        v-else
        id="filterShadow"
        class="rounded-xl h-10 sm:px-2 items-center sm:bg-gray-100 dark:bg-dark-700 flex text-ellipsis app-filter-width whitespace-nowrap !overflow-x-scroll">
        <div
          @click="leftScroll()"
          v-if="show_left"
          class="cursor-pointer absolute left-0 z-10 h-10 flex items-center bg-white app-left-shadow px-2 sm:hidden">
          <app-icon name="angle-left"></app-icon>
        </div>
        <el-radio-group
          size="small"
          class="smart-filter-radio-group md:ml-0 sm:-ml-1 gap-0 !flex"
          v-model="cacheFilters[index].value"
          @change="setChange">
          <el-radio-button
            v-for="option in filter.options"
            :label="option.value"
            class="bg-gray-100 dark:bg-dark-700 rounded-xl !mr-2">
            {{ $t(option.name) }}
          </el-radio-button>
        </el-radio-group>
        <div
          @click="rightScroll()"
          v-if="show_right"
          class="cursor-pointer absolute right-0 h-10 flex items-center bg-white app-right-shadow px-2 sm:hidden">
          <app-icon name="angle-right"></app-icon>
        </div>
      </div>
    </div>
    <div
      v-if="!compact"
      class="flex w-full md:flex-1 gap-2"
      :class="{ 'justify-end': onlyAdvenced }">
      <div :class="onlyAdvenced ? 'flex-1 lg:flex-initial' : 'flex-1'">
        <el-popover
          v-model:visible="visible"
          popper-class="table-smart-search md:!w-96 !w-full !-m-1.5 md:!m-0"
          placement="bottom-start"
          trigger="manual"
          :width="400">
          <template #reference>
            <el-input
              ref="smartSeach"
              :autofocus="true"
              size="small"
              class="table-smart-search-input float-right"
              @keyup.esc="closeSmartSearch()"
              :placeholder="onlyAdvenced ? $t('filters') : $t('search')"
              @keydown.space="handleSpace()"
              :readonly="onlyAdvenced"
              @click="openSmartSearch()"
              @keyup.enter="setSmartFilterValue(activeFilterItemKey)"
              @input="checkFilterType()"
              v-model="key"
              @keyup.down="changeActive('down')"
              @keyup.up="changeActive('up')"
              @blur="checkClosable()">
              <template #prefix>
                <div class="flex items-center h-10 px-1.5">
                  <app-icon
                    :name="onlyAdvenced ? 'filter' : 'search'"></app-icon>
                </div>
              </template>
              <template #suffix>
                <div class="flex items-center h-10 px-2">
                  <div class="w-auto app-filter-truncate-width overflow-x-auto">
                    <template v-for="(filter, index) in cacheFilters">
                      <el-tooltip
                        v-if="filter.value != null && filter.type != 'primary'"
                        class="box-item"
                        effect="dark"
                        :content="
                          $t(filter.name) + ': ' + getFilterLabel(filter)
                        "
                        placement="top">
                        <span
                          class="rounded-lg inline-flex items-center mr-1.5 px-2.5 py-1.5 bg-gray-200 dark:bg-dark-600 bg-opacity-50 text-gray-700 dark:text-dark-200 text-xs">
                          <app-icon
                            type="solid"
                            class="w-3 h-3 mr-2 text-gray-500 dark:text-dark-400"
                            :name="
                              filter.icon ? filter.icon : 'filter'
                            "></app-icon>
                          <span
                            v-if="filter.value.name"
                            class="capitalize app-max-width-filter truncate"
                            >{{ getFilterLabel(filter).name }}</span
                          >
                          <span
                            v-else
                            class="capitalize app-max-width-filter truncate"
                            >{{ getFilterLabel(filter) }}</span
                          >
                          <span
                            class="pl-2 cursor-pointer"
                            v-if="!filter.required"
                            ><app-icon
                              @click="clearFilter(index)"
                              class="w-3 h-3 rounded-full text-gray-500 dark:text-dark-400 hover:bg-gray-100 cursor-pointer"
                              name="times-circle"
                              type="solid"></app-icon
                          ></span>
                        </span>
                      </el-tooltip>
                    </template>
                  </div>
                  <div
                    class="w-auto cursor-pointer"
                    @click="clearFilters()"
                    v-if="!onlyAdvenced">
                    <div
                      class="flex items-center rounded-full justify-center h-5 w-5 hover:bg-gray-100">
                      <app-icon class="text-gray-500" name="times"></app-icon>
                    </div>
                  </div>
                </div>
              </template>
            </el-input>
            <app-button
              v-if="!compact"
              @click="openAdvencedSearch"
              :flexible="true"
              prefix-icon="filter"
              color="default"
              class="float-right">
              <span>
                {{ $t("filters") }}
              </span>
            </app-button>
          </template>
          <div class="px-2 pt-3">
            <div v-if="getFiltersCount('smart', true) != 0">
              <h6
                class="text-xs px-3 tracking-wider font-light uppercase text-gray-400 dark:text-dark-500">
                {{ $t("component.table_smart_search.smart_search") }}
              </h6>
              <div class="pt-1 pb-2">
                <ul class="px-1">
                  <li v-for="(item, index) in getFilters('smart', true)">
                    <a
                      href="javascript:"
                      @click="setSmartFilterValue(index)"
                      class="flex group px-2 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-700"
                      :class="{
                        'bg-indigo-50 dark:bg-indigo-700 ':
                          activeFilterItemKey == index,
                      }">
                      <span
                        class="flex-1 flex items-center font-normal text-gray-800 dark:text-dark-100">
                        <app-icon
                          class="w-4 h-4 mr-2"
                          :class="{
                            'text-indigo-500 dark:text-dark-300':
                              activeFilterItemKey == index,
                            'text-gray-400 dark:text-dark-400':
                              activeFilterItemKey != index,
                          }"
                          :name="item.icon ? item.icon : 'filter'"
                          type="light"></app-icon>
                        <span
                          class="min-w-fit"
                          :class="{
                            'text-indigo-600 dark:text-dark-200':
                              activeFilterItemKey == index,
                          }">
                          {{ $t(item.name) }}
                        </span>
                        <el-tooltip :content="key">
                          <span
                            class="font-light text-xs w-24 truncate text-gray-400 dark:text-dark-500 ml-2 cursor-pointer"
                            :class="{
                              'inline-block ': activeFilterItemKey == index,
                              'hidden ': activeFilterItemKey != index,
                            }">
                            {{ key }}
                          </span>
                        </el-tooltip>
                      </span>
                      <div
                        class="w-auto flex"
                        :class="{
                          'inline-block ': activeFilterItemKey == index,
                          'hidden ': activeFilterItemKey != index,
                        }">
                        <span class="text-xs mr-1.5 text-indigo-500">{{
                          $t("component.table_smart_search.select")
                        }}</span>
                        <span
                          class="w-4 h-4 bg-white dark:bg-dark-800 rounded-md shadow-sm flex items-center justify-center text-gray-500 dark:text-dark-400">
                          <app-icon
                            class="w-3 h-3"
                            name="arrow-right"></app-icon>
                        </span>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div v-if="savedFilters.length > 0">
              <h6
                class="text-xs px-3 tracking-wider font-light uppercase text-gray-400 dark:text-dark-500">
                {{ $t("component.table_smart_search.saved_filters") }}
              </h6>
              <div class="pt-1 pb-2">
                <ul>
                  <li class="group" v-for="filter in savedFilters">
                    <a
                      href="javascript:"
                      class="px-3 py-2 rounded-lg flex hover:bg-gray-50"
                      ><span
                        @click="setSavedFilter(filter)"
                        class="flex-1 text-gray-900 dark:text-dark-50"
                        ><app-icon
                          class="w-4 h-4 mr-2 text-gray-400 dark:text-dark-500"
                          name="folder"></app-icon>
                        {{ filter.name }}</span
                      >
                      <span
                        @click="confirmDeleteSavedFilter(filter)"
                        class="w-auto cursor-pointer">
                        <app-icon
                          name="trash"
                          class="text-gray-500 hover:text-gray-700"></app-icon>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div v-if="getFiltersCount() - getFiltersCount('smart', true) != 0">
              <h6
                class="text-xs px-3 tracking-wider font-light uppercase text-gray-400 dark:text-dark-500">
                {{ $t("component.table_smart_search.advanced_search") }}
              </h6>
              <div class="pt-1 pb-2">
                <ul>
                  <li class="group">
                    <a
                      @click="showAdvanced"
                      href="javascript:"
                      class="px-3 flex items-center gap-2 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-700">
                      <span class="flex-1 text-gray-900 dark:text-dark-50">
                        <app-icon
                          class="w-4 h-4 mr-2 text-gray-400 dark:text-dark-500"
                          name="filter"></app-icon>
                        {{
                          $t("component.table_smart_search.for_more_options")
                        }}
                      </span>
                      <app-badge
                        class="ml-2"
                        color="primary"
                        size="small"
                        :label="
                          getFiltersCount() -
                          getFiltersCount('smart', true) +
                          ' ' +
                          $t('component.table_smart_search.more_filter')
                        "></app-badge>
                      <span
                        class="w-6 h-6 justify-center items-center hidden group-hover:flex hover:bg-white dark:hover:bg-dark-600 dark:text-white">
                        <app-icon class="w-4 h-4" name="arrow-right"></app-icon
                      ></span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </el-popover>
      </div>
      <div class="w-auto" v-if="!compact && Object.keys(sortables).length > 0">
        <el-popover :width="270" trigger="click" placement="bottom">
          <div class="px-2 pt-3 pb-2">
            <h2 class="font-thin px-3 uppercase tracking-wider text-sm">
              {{ $t("component.table_smart_search.sort_by") }}
            </h2>
            <template v-for="(filter, key) in sortables">
              <div
                @click="setSort(key, $t(filter.name))"
                class="px-3 py-2.5 flex font-normal text-gray-900 dark:text-dark-50 cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-900 rounded-lg"
                :class="sort_by == key ? 'bg-indigo-50 text-indigo-500' : ''">
                <div class="w-auto">
                  <app-icon
                    class="w-4 h-4 mr-2"
                    :name="filter.icon ? filter.icon : 'sort'"
                    type="light"></app-icon>
                </div>
                <div class="flex-1">
                  {{ $t(filter.name) }}
                </div>
                <div class="w-auto" v-if="sort_by == key">
                  <app-icon
                    type="duotone"
                    class="text-indigo-500"
                    :name="
                      sort_direction == 'asc' ? 'sort-up' : 'sort-down'
                    "></app-icon>
                </div>
              </div>
            </template>
          </div>
          <template #reference>
            <app-button color="default" class="border min-w-max">
              <app-icon name="sort"></app-icon>
              <span class="ml-3 inline-block" v-if="sort_by">{{
                sort_name
              }}</span>
              <span
                @click="clearSort()"
                class="ml-3 inline-block hover:text-indigo-500 cursor-pointer"
                v-if="sort_by">
                <app-icon name="times"></app-icon>
              </span>
            </app-button>
          </template>
        </el-popover>
      </div>
    </div>
  </div>
  <Modal size="small" v-model="advancedVisible" @close="backToSmartSearch">
    <template #header>
      <div class="p-6">
        <app-title :with-back="true" @back="backToSmartSearch" icon="filter">
          {{ $t("component.table_smart_search.advanced_search") }}
        </app-title>
      </div>
    </template>
    <div class="p-6">
      <div v-for="(filter, index) in cacheFilters">
        <div
          @click="setSmartFilterValue(index)"
          class="group block mb-4 rounded-lg">
          <div class="flex">
            <span
              class="flex-1 flex mb-1 items-center uppercase tracking-wider text-xs text-gray-500 dark:text-dark-400">
              <app-icon
                class="w-4 h-4 mr-2 text-gray-400 dark:text-dark-500"
                :name="filter.icon ? filter.icon : 'filter'"></app-icon>
              <span>{{ $t(filter.name) }}</span>
            </span>
          </div>
          <div class="pt-2">
            <TableFilterInput
              :query="filter.query || ''"
              :datepickerPosition="true"
              :options="filter.options"
              :type="filter.valueType"
              v-model="filter.value"></TableFilterInput>
          </div>
        </div>
      </div>
    </div>
    <template #footer>
      <div class="flex p-6 gap-5 dark:bg-dark-800">
        <div class="flex-1">
          <el-popover
            v-model:visible="filterFormVisible"
            placement="top"
            :offset="25"
            trigger="manual"
            :width="300">
            <template #reference>
              <app-button
                :fulled="true"
                size="lg"
                @click="filterFormVisible = true"
                color="default"
                prefix-icon="save">
                {{ $t("component.table_smart_search.save_filter") }}
              </app-button>
            </template>
            <div class="p-4">
              <app-form-row
                :label="$t('component.table_smart_search.filter_name')"
                :required="true"
                :description="
                  $t('component.table_smart_search.filter_description')
                ">
                <el-input v-model="filterForm.name"></el-input>
              </app-form-row>
              <div class="text-right">
                <app-button
                  size="lg"
                  class="mr-2"
                  color="default"
                  @click="filterFormVisible = false">
                  {{ $t("cancel") }}
                </app-button>
                <app-button
                  size="lg"
                  color="primary"
                  @click="saveFilter()"
                  suffix-icon="folder">
                  {{ $t("save") }}
                </app-button>
              </div>
            </div>
          </el-popover>
        </div>
        <div class="flex-1">
          <app-button
            :fulled="true"
            size="lg"
            color="primary"
            suffix-icon="filter"
            @click="setChange">
            {{ $t("apply") }}
          </app-button>
        </div>
      </div>
    </template>
  </Modal>
  <Confirm
    v-model="deleteFilterConfirmVisible"
    :title="$t('component.table_smart_search.filter_detele_confirm_title')"
    @confirm="deleteSavedFilter()"
    :description="
      $t('component.table_smart_search.filter_detele_confirm_description')
    "></Confirm>
</template>
<script>
import { SearchIcon } from "@heroicons/vue/solid";
import TableFilterInput from "./TableFilterInput.vue";
import Confirm from "./Confirm.vue";
import { mapActions, mapGetters } from "vuex";
import { ElMessage } from "element-plus";
import Modal from "./Modal.vue";

export default {
  components: { SearchIcon, TableFilterInput, Confirm, Modal },
  props: {
    compact: { required: false, default: false },
    defaultFilters: {
      required: false,
      default: {},
    },
    remember: {
      required: false,
      default: true,
    },
  },
  data() {
    return {
      show_right: false,
      show_left: false,
      smartFilterShadow: "",
      sort_name: null,
      sort_by: null,
      sort_direction: "",
      deleteFilter: {},
      deleteFilterConfirmVisible: false,
      cacheFilters: {},
      savedFilters: [],
      show: true,
      key: "",
      activeFilterItemIndex: 0,
      activeFilterItemKey: null,
      visible: false,
      filterFormVisible: false,
      advancedVisible: false,
      onlyAdvenced: false,
      activeFilter: null,
      scrollX: 0,
      filterForm: {
        name: "",
      },
      valueTypes: {
        daterange: (val) => {
          return this.$t("component.table_smart_search.value_type_daterange", {
            start: val[0],
            end: val[1],
          });
        },
        datetimerange: (val) => {
          return this.$t("component.table_smart_search.value_type_daterange", {
            start: val[0],
            end: val[1],
          });
        },
        text: (val) => {
          return val;
        },
        select: (val) => {
          return this.$t(val);
        },
        user: (val) => {
          return val.name;
        },
        brand: (val) => {
          return val.name;
        },
        collection: (val) => {
          return val.name;
        },
        title: (val) => {
          return val.name;
        },
        boolean: (val) => {
          return val
            ? this.$t("component.table_smart_search.value_type_bool_true")
            : this.$t("component.table_smart_search.value_type_bool_false");
        },
        category: (val) => {
          return val.name;
        },
        result_code: (val) => {
          return val.name;
        },
        service: (val) => {
          return val.name;
        },
        job: (val) => {
          return val.name;
        },
        city: (val) => {
          return val.name;
        },
        district: (val) => {
          return val.name;
        },
        address: (val) => {
          return val.name;
        },
        default: (val) => {
          return val;
        },
      },
    };
  },
  created() {
    this.checkRoute();
    this.setActiveFilterItem(0);
    this.getSavedFilters();
    this.onlyAdvenced = this.getFiltersCount("smart") == 0;
  },
  mounted() {
    //this.checkRightShadow();
    //this.checkLeftShadow();
  },
  methods: {
    openAdvencedSearch() {
      this.onlyAdvenced = true;
      this.openSmartSearch();
    },
    showAdvanced() {
      this.visible = false;
      this.advancedVisible = true;
    },
    rightScroll() {
      document.getElementById("filterShadow").scrollLeft += 30;
    },
    leftScroll() {
      document.getElementById("filterShadow").scrollLeft -= 30;
    },
    checkRightShadow() {
      if (
        document.getElementById("widthShadow").clientWidth <
        document.getElementById("widthShadow").scrollWidth
      ) {
        this.smartFilterShadow = "box-shadow: inset -5px 0px 10px -10px;";
      }
    },
    checkLeftShadow() {
      if (document.getElementById("widthShadow").scrollLeft > 5) {
        this.smartFilterShadow = "box-shadow: -5px 0px 10px -10px;";
      }
    },
    ...mapActions(["updateCurrentUser"]),
    backToSmartSearch() {
      this.advancedVisible = false;
      if (this.onlyAdvenced) {
        this.visible = this.savedFilters.length > 0;
      } else {
        this.visible = true;
      }
    },
    getFilterLabel(filter) {
      console.log(filter)
      if (
        this.valueTypes[filter.valueType] &&
        typeof this.valueTypes[filter.valueType] !== "undefined"
      )
        return this.valueTypes[filter.valueType](filter.value);
      else return this.valueTypes.default(filter.value);
    },
    handleSpace() {
      setTimeout(() => {
        this.visible = true;
      }, 300);
      this.key += " ";
    },
    setFilter() {},
    setSort(key, name) {
      this.sort_name = name;
      this.sort_direction = this.sort_direction == "asc" ? "desc" : "asc";
      this.sort_by = key;
      this.setChange();
    },
    clearSort() {
      this.sort_name = null;
      this.sort_direction = null;
      this.sort_by = null;
      this.setChange();
    },
    getFilters(type, unused = false) {
      let filters = {};
      Object.keys(this.cacheFilters).forEach((key) => {
        if (
          this.cacheFilters[key].type == type &&
          (!unused ||
            (unused &&
              (!this.cacheFilters[key].value ||
                this.cacheFilters[key].value == "")))
        ) {
          filters[key] = this.cacheFilters[key];
        }
      });
      return filters;
    },
    getFiltersCount(type = null, unused = false) {
      let count = 0;
      Object.keys(this.cacheFilters).forEach((key) => {
        if (
          (this.cacheFilters[key].type == type || !type) &&
          (!unused ||
            (unused &&
              (!this.cacheFilters[key].value ||
                this.cacheFilters[key].value == "")))
        ) {
          count++;
        }
      });
      return count;
    },
    clearFilter(index) {
      this.cacheFilters[index].value = null;
      this.setChange();
    },
    clearFilters() {
      let filters = this.cacheFilters;
      Object.keys(filters).forEach((index) => {
        filters[index].value = null;
      });
      this.cacheFilters = filters;
      this.closeSmartSearch();
      this.setChange();
    },
    openSmartSearch() {
      if (this.onlyAdvenced) {
        if (this.savedFilters.length < 1) {
          this.advancedVisible = true;
        } else {
          this.visible = true;
        }
      } else {
        this.visible = true;
      }
    },
    closeSmartSearch() {
      this.visible = false;
      this.filterFormVisible = false;
      this.advancedVisible = false;
      this.key = "";
    },
    checkClosable() {
      setTimeout(() => {
        if (!this.advancedVisible) {
          this.closeSmartSearch();
        }
      }, 250);
    },
    setActiveFilterItem(index, withValueType = false) {
      let filters = this.getFilters("smart");
      Object.keys(filters)
        .reverse()
        .slice()
        .forEach((filterKey, filterIndex) => {
          filterIndex = Object.keys(filters).length - filterIndex - 1;
          if (
            index ==
            (withValueType ? filters[filterKey].valueType : filterIndex)
          ) {
            this.activeFilterItemIndex = filterIndex;
            this.activeFilterItemKey = filterKey;
          }
        });
    },
    checkFilterType() {
      if (this.key && this.key != "") this.visible = true;
      if (this.key == "") {
        return this.setActiveFilterItem("text", true);
      } else if (
        this.key.includes("@") ||
        this.key.includes("-") ||
        this.key.includes("_")
      ) {
        return this.setActiveFilterItem("email", true);
      } else if (
        this.key.length > 9 &&
        this.key.length < 12 &&
        !isNaN(this.key)
      ) {
        return this.setActiveFilterItem("phone", true);
      } else if (!isNaN(this.key)) {
        return this.setActiveFilterItem("number", true);
      } else {
        return this.setActiveFilterItem("text", true);
      }
    },
    setSavedFilter(filters) {
      Object.keys(filters.values).forEach((key) => {
        if (this.cacheFilters[key])
          this.cacheFilters[key].value = filters.values[key];
      });
      this.setChange();
    },
    checkRoute() {
      if (this.$route.query.sort && this.remember) {
        let sort = JSON.parse(atob(this.$route.query.sort));
        this.sort_name = sort.sort_name;
        this.sort_by = sort.sort_by;
        this.sort_direction = sort.sort_direction;
      }
      if (this.$route.query.filters && this.remember) {
        this.cacheFilters = JSON.parse(atob(this.$route.query.filters));
        this.setChange();
      } else {
        this.cacheFilters = {
          ...JSON.parse(JSON.stringify(this.defaultFilters)),
        };
      }
    },
    setChange(val = null) {
      this.$nextTick(() => {
        let filterValues = {};
        Object.keys(this.cacheFilters).forEach((key) => {
          filterValues[key] = this.cacheFilters[key].value;
        });
        filterValues.sort_by = this.sort_by;
        filterValues.sort_direction = this.sort_direction;
        this.$emit("update", this.cacheFilters);
        this.$emit("filter-change", filterValues);
        this.closeSmartSearch();
        if (this.remember) {
          this.$router.replace({
            path: this.$route.path,
            query: {
              ...this.$route.query,
              filters: btoa(JSON.stringify({ ...this.cacheFilters })),
              sort: btoa(
                JSON.stringify({
                  sort_name: this.sort_name,
                  sort_by: this.sort_by,
                  sort_direction: this.sort_direction,
                })
              ),
            },
          });
        }
      });
    },
    setSmartFilterValue(index = false) {
      if (this.key && this.key != "") {
        this.cacheFilters[index].value = this.key;
        this.key = "";
        this.setChange();
        this.closeSmartSearch();
      }
    },
    changeActive(direction) {
      let index = 0;
      if (direction == "up") {
        if (0 == this.activeFilterItemIndex) {
          index = this.getFiltersCount("smart") - 1;
        } else {
          index = --this.activeFilterItemIndex;
        }
      } else {
        if (this.getFiltersCount("smart") - 1 == this.activeFilterItemIndex) {
          index = 0;
        } else {
          index = ++this.activeFilterItemIndex;
        }
      }
      this.setActiveFilterItem(index);
    },
    getSavedFilters() {
      let filters = [];
      this.currentUser.settings.filters.forEach((filter) => {
        if (filter.path == this.$route.path) {
          filters.push(filter);
        }
      });
      this.savedFilters = filters;
      return this.cacheFilters;
    },
    updateSavedFilters() {
      this.updateCurrentUser();
      this.getSavedFilters();
    },
    confirmDeleteSavedFilter(filter) {
      this.deleteFilter = filter;
      this.visible = false;
      this.deleteFilterConfirmVisible = true;
    },
    deleteSavedFilter() {
      let index = this.currentUser.settings.filters.findIndex(
        (element) => element.key == this.deleteFilter.key
      );
      this.currentUser.settings.filters.splice(index, 1);
      ElMessage.success(this.$t("component.table_smart_search.filter_deleted"));
      this.updateSavedFilters();
      this.visible = true;
    },
    saveFilter() {
      if (this.filterForm.name != "") {
        let values = {};
        Object.keys(this.cacheFilters).forEach((key) => {
          if (this.cacheFilters[key].value != null) {
            values[key] = this.cacheFilters[key].value;
          }
        });
        if (Object.keys(values).length > 0) {
          this.currentUser.settings.filters.push({
            ...this.filterForm,
            key: Math.random().toString(16).slice(2),
            path: this.$route.path,
            values: values,
          });
          this.filterForm.name = "";
          this.filterFormVisible = false;
          this.advancedVisible = false;
          this.updateSavedFilters();
        } else {
          ElMessage.warning({
            message: this.$t("component.table_smart_search.not_set_filter"),
          });
        }
      } else {
        ElMessage.warning({
          message: this.$t("component.table_smart_search.set_filter_name"),
        });
      }
    },
  },
  watch: {},
  computed: {
    ...mapGetters(["currentUser"]),
    primaryFilters() {
      let primaryFilters = {};
      Object.keys(this.cacheFilters).forEach((key) => {
        if (this.cacheFilters[key].type == "primary")
          primaryFilters[key] = this.cacheFilters[key];
      });
      return primaryFilters;
    },
    sortables() {
      let sortables = {};
      Object.keys(this.cacheFilters).forEach((key) => {
        if (this.cacheFilters[key].sortable)
          sortables[key] = this.cacheFilters[key];
      });
      return sortables;
    },
    isFiltersEmpty() {
      return this.$api.isempty(this.cacheFilters);
    },
  },
};
</script>
<style>
.table-smart-search-input input {
  border-radius: 12px !important;

  border: 0;
}
.table-smart-search-input input:focus {
  border: 0 !important;
  box-shadow: 0 !important;
  outline: none !important;
}

.me-module-main .smart-filter-radio-group .el-radio-button__inner{
  @apply hover:text-red-600 !important
}

.me-module-main .smart-filter-radio-group .el-radio-button.is-active .el-radio-button__inner{
  @apply bg-red-600 !important
}

.smart-filter-radio-group .el-radio-button.is-active .el-radio-button__inner {
  @apply bg-indigo-500 text-white dark:text-black !important;
}
.smart-filter-radio-group .el-radio-button .el-radio-button__inner {
  @apply border-0 bg-transparent rounded-lg !important;
}

.app-right-shadow {
  box-shadow: -10px 0px 10px 1px #fff;
}
.app-left-shadow {
  box-shadow: 10px 0px 10px 1px #fff;
}
.app-max-width-filter {
  max-width: 80px;
}
.app-filter-truncate-width {
  max-width: 180px;
}

@media only screen and (min-width: 640px) {
  .app-filter-truncate-width {
    max-width: 300px;
  }
}

@media only screen and (min-width: 1500px) {
  .app-filter-truncate-width {
    max-width: 700px;
  }
}
</style>
