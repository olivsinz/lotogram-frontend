<template>
  <div :class="compact ? 'app-table-compact' : 'app-table'">
    <div class="pb-3">
      <div class="app-table-header" v-if="selected.length > 0">
        <div class="app-module-toolbar actions flex pb-0 pt-0 md:h-10">
          <div class="w-auto">
            <template v-for="(item, key) in defaultActions">
              <!-- && $api.has(modal + '.' + item.permission) -->
              <app-button
                v-if="
                  anyHasAction(key) 
                "
                :key="key"
                @click="actionModal(key)"
                color="default"
                class="mr-2"
                :prefix-icon="item.icon">
                {{ item.name }}
              </app-button>
            </template>
            <el-button
              v-if="downloadable"
              @click="download"
              class="mr-1"
              size="small">
              <i class="el-icon-download mr-0"></i
              >{{ $t("component.table.export") }}
            </el-button>
          </div>
          <div
            class="flex-1 flex items-center justify-end text-sm text-gray-500 dark:text-dark-400">
            {{ selected.length }} {{ $t("component.table.record_selected") }}
          </div>
        </div>
      </div>
      <div v-else>
        <TableSmartSearch
          :remember="!compact"
          :compact="compact"
          ref="tableSmartSearch"
          :default-filters="filters"
          @filter-change="handleChangeSmartTable"></TableSmartSearch>
      </div>
    </div>
    <div v-if="withGraph && items.length > 0">
      <TableGraph
        :compact="compact"
        :total="total"
        :totals="graphTotals"
        :options="graphOptions"
        :items="items"
        :type="graphType"
        :key="tableGraphId"
        :ref="tableGraphId"></TableGraph>
    </div>
    <div v-if="!compact">
      <el-table
        class="pb-12"
        ref="multipleTable"
        :data="items"
        style="width: 100%"
        @selection-change="handleSelectionChange">
        <el-table-column
          v-if="selectable"
          type="selection"
          width="42"></el-table-column>
        <slot></slot>
        <el-table-column v-if="selectable" align="right" width="35">
          <template v-slot="scope">
            <div class="flex items-center" v-if="hasActions(scope.row)">
              <el-dropdown
                :hide-on-click="true"
                size="medium"
                trigger="click"
                @command="handleAction">
                <app-icon
                  type="solid"
                  class="text-sm"
                  name="ellipsis-vertical"></app-icon>
                <template #dropdown>
                  <el-dropdown-menu>
                    <!--<router-link :to="$route.fullPath + '/' + scope.row.id.toString() + '/edit'">
                  <el-dropdown-item><i class="el-icon-edit-outline"></i> Düzenle</el-dropdown-item>
                </router-link>-->
                    <template
                      v-for="(item, key) in defaultActions"
                      :key="item.key">
                      <el-dropdown-item
                        v-if="
                          !hideWithRequires(item, scope.row)
                        "
                        :command="{ key: key, item: scope.row }">
                        <app-icon class="mr-2" :name="item.icon"></app-icon>
                        {{ item.name }}
                      </el-dropdown-item>
                    </template>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <app-information v-model="loadErrors"></app-information>

      <!--Landing-->
      <div
        class="app-table-landing pb-4"
        v-if="items.length === 0 && !loading && loadErrors.length === 0">
        <template v-if="!archived">
          <div class="text-center row pt-4">
            <div style="width: 200px" class="mx-auto">
              <app-svg
                v-if="hasRequiredFilters"
                :src="'/assets/img/svg/select.svg'"></app-svg>
              <app-svg
                v-else
                :src="'/assets/img/svg/' + vector + '.svg'"></app-svg>
            </div>
            <div class="col-12">
              <div
                class="text-center"
                @click="$refs.tableSmartSearch.showAdvanced()"
                v-if="hasRequiredFilters">
                <h5 class="mb-2 font-bold">
                  {{ $t("component.table.choose_filter") }}
                </h5>
                <span class="text-gray-500 cursor-pointer">
                  {{ $t("component.table.choose_filter_description_start") }}
                  <app-badge class="mx-1" v-for="filter in requiredFilters"
                    >{{ $t(filter.name) }}
                  </app-badge>
                  {{
                    $t("component.table.choose_filter_description_end")
                  }}</span
                >
                <div class="mt-4">
                  <app-button
                    prefix-icon="filter"
                    suffix-icon="arrow-right"
                    color="default">
                    {{ $t("component.table.filter_select") }}
                  </app-button>
                </div>
              </div>
              <div class="text-center" v-else-if="getSelectedFiltersCount()">
                <h5 class="mb-2 font-bold">
                  {{ $t("component.table.filter_title") }}
                </h5>
                <span>
                  {{ $t("component.table.filter_description_start") }}
                  <br />
                  {{ $t("component.table.filter_description_end") }}
                </span>
                <div class="mt-4">
                  <app-button
                    prefix-icon="filter"
                    suffix-icon="times"
                    color="primary"
                    type="solid"
                    @click="clearFilters">
                    {{ $t("component.table.filter_clear") }}
                  </app-button>
                </div>
              </div>
              <div class="col-12" v-else>
                <h5 class="mb-2 font-bold">
                  {{ $t("component.table.no_record_found_title") }}
                </h5>
                <span>
                  {{
                    text || $t("component.table.no_record_found_description")
                  }}
                </span>
                <div class="mt-4">
                  <slot name="action"></slot>
                </div>
              </div>
            </div>
          </div>
        </template>
        <template v-else class="pb-4">
          <div class="app-table-landing-left">
            <div class="app-table-landing-cover">
              <app-svg :src="'/assets/img/svg/archived.svg'"></app-svg>
            </div>
          </div>
          <div class="app-table-landing-right">
            <div class="app-table-landing-cover">
              <h6 class="mb-2">{{ $t("component.table.archive_title") }}</h6>
              <small>
                {{ $t("component.table.archive_description") }}
              </small>
              <div class="mt-3">
                <div
                  class="bg-white text-dark r-2x px-4 py-3 shadow pointer"
                  @click="archived = false">
                  <i class="el-icon-back mr-1"></i
                  >{{ $t("component.table.add_records") }}
                  <i class="el-icon-folder float-right mt-1"></i>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
      <!--Landing-->

      <div v-if="loading" class="px-2 pt-3">
        <el-skeleton variant="text" animated />
      </div>
      <div class="mb-12 sm:mb-0"></div>
      <!--Pagination-->
      <div class="flex flex-wrap app-table-pagination mt-4">
        <div class="float-left mb-4">
          <div class="row row-xs">
            <div class="col-auto" v-if="downloadable">
              <app-button
                prefix-icon="download"
                @click="showExportModal"
                color="default"
                class="mr-2"
                ><i class="el-icon-download mr-0"></i
                >{{ $t("component.table.export") }}</app-button
              >
            </div>
            <div class="col-auto" v-if="archivable">
              <el-select v-model="archived" size="small" @input="getData">
                <el-option
                  :value="false"
                  :label="$t('component.table.add_records')"
                  >{{ $t("component.table.add_records") }}</el-option
                >
                <el-option
                  :value="true"
                  label="$t('component.table.archive_records')"
                  >{{ $t("component.table.archive_records") }}</el-option
                >
              </el-select>
            </div>
          </div>
        </div>
        <div class="inline-block flex-wrap ml-auto float-right">
          <el-pagination
            :pager-count="4"
            v-if="items.length > 0 && !loading"
            background
            v-model:current-page="pagination.current_page"
            v-model:page-size="pagination.per_page"
            :page-sizes="[15, 25, 50, 100]"
            layout="total, prev, pager, next, sizes "
            :total="pagination.total"
            @size-change="handleChangeSize(filters)"
            @current-change="handleChangePagination(filters)">
          </el-pagination>
        </div>
      </div>
      <!--Pagination-->
      <!--Action Modals-->
      <Confirm
        @close="clear"
        v-if="action.modalVisible"
        :icon="
          action.percent == 100 ? 'check' : defaultActions[action.active].icon
        "
        :title="
          action.status ? $t('waiting') : defaultActions[action.active].name
        "
        :description="defaultActions[action.active].confirmText"
        :confirm-button-icon="defaultActions[action.active].icon"
        :confirm-button-text="
          action.status
            ? $t('waiting')
            : action.percent == 100
            ? $t('okey')
            : defaultActions[action.active].name
        "
        v-model="action.modalVisible"
        :close-on-confirm="false"
        @confirm="runAction"
        @cancel="clear">
        <div class="-mt-6">
          <div
            v-if="defaultActions[action.active].payload && errors.length == 0">
            <app-form-row
              v-for="(type, key) in defaultActions[action.active].payload"
              :label="$t(key)">
              <TableFilterInput
                :query="defaultActions[action.active].payload[key].query || ''"
                :options="[]"
                :type="defaultActions[action.active].payload[key].type"
                v-model="
                  defaultActions[action.active].payload[key].value
                "></TableFilterInput>
            </app-form-row>
          </div>
          <p class="mt-1" v-if="selected.length > 0">
            <span class="text-indigo-700 text-sm">
              <strong>
                {{ selected.length }}
              </strong>
              {{ $t("component.table.affected_record") }}
            </span>
          </p>
          <div class="mt-4 mb-4" v-if="action.status">
            <el-progress
              :text-inside="true"
              :stroke-width="20"
              :percentage="action.percent"></el-progress>
          </div>
          <div
            v-if="errors.length > 0 && selected.length === 0"
            class="flex gap-4 r-3x mb-0"
            role="alert">
            <div class="w-auto">
              <app-icon
                type="duotone"
                name="triangle-exclamation"
                class="text-red-500 text-2xl"></app-icon>
            </div>
            <div class="flex-1">
              <strong class="text-lg"
                >{{ errors.length }}
                {{ $t("component.table.record_failed_description") }}</strong
              >
              <div class="mt-2" v-for="item in errors">
                <span class="d-block text-sm font-weight-bold"
                  >{{ item.field.name }}
                  <small><i class="el-icon-top-right"></i></small
                ></span>
                <small
                  class="d-block"
                  v-if="typeof item === 'object'"
                  v-for="error in item.data"
                  >{{ error.message }}</small
                >
                <small class="d-block" v-else>{{ item.data.message }}</small>
              </div>
            </div>
          </div>
        </div>
      </Confirm>

      <!--Action Modals-->
      <Modal size="small" v-model="exportModalVisible">
        <template #header>
          <div class="p-6">
            <app-title
              icon="download"
              :description="$t('component.table.export_description')">
              {{ $t("component.table.export") }}
            </app-title>
          </div>
        </template>
        <app-information class="m-3" v-model="errors"></app-information>
        <div class="p-6">
          <app-empty
            icon="envelopes-bulk"
            :title="$t('component.table.export_to_mail_title')"
            :description="
              $t('component.table.export_to_mail_description')
            "></app-empty>
          <small
            @click="basicExportConfirmVisible = true"
            class="text-indigo-500 cursor-pointer">
            {{ $t("component.table.export_basic") }}</small
          >
          <Confirm
            icon="download"
            :title="$t('component.table.export_basic_confirm_title')"
            :description="
              $t('component.table.export_basic_confirm_description')
            "
            confirm-button-icon="download"
            :confirm-button-text="$t('download')"
            v-model="basicExportConfirmVisible"
            @confirm="download(true)"
            @cancel="basicExportConfirmVisible = false">
          </Confirm>
        </div>
        <template #footer>
          <div class="p-6 flex-col flex gap-4">
            <app-button
              :fulled="true"
              size="lg"
              :suffix-icon="exportable ? 'download' : 'clock'"
              @click="sendExportRequest()">
              {{ $t("component.table.export") }}
            </app-button>
          </div>
        </template>
      </Modal>
    </div>
  </div>
</template>
<script>
import XLSX from "xlsx";
import { mapGetters } from "vuex";
import TableSmartSearch from "./TableSmartSearch.vue";
import TableGraph from "./TableGraph.vue";
import TableFilterInput from "./TableFilterInput.vue";
import { DotsVerticalIcon, SearchIcon, FilterIcon } from "@heroicons/vue/solid";
import Confirm from "./../../components/app/Confirm.vue";
import Modal from "./../../components/app/Modal.vue";

export default {
  components: {
    TableSmartSearch,
    TableGraph,
    TableFilterInput,
    DotsVerticalIcon,
    SearchIcon,
    FilterIcon,
    Confirm,
    Modal,
  },
  props: {
    modal: { required: false, default: "" },
    compact: { required: false, default: false },
    endpoint: { required: false },
    filters: {
      required: false,
      default: () => {
        return {};
      },
    },
    landing: { required: false, default: "default" },
    text: {
      required: false,
      default: false,
    },
    vector: { required: false, default: "empty" },
    back: { required: false, default: false },
    create: { required: false, default: false },
    createtext: { required: false, default: false },
    editable: { required: false, default: true },
    deletable: { required: false, default: true },
    downloadable: { required: false, default: false },
    archivable: { required: false, default: false },
    graphTotals: { required: false, default: [] },
    graphType: { required: false, default: "area" },
    withGraph: { required: false, default: false },
    graphOptions: { required: false, default: [] },
    actions: {
      required: false,
      default: () => {
        return {};
      },
    },
    selectable: { required: false, default: false },
    beforeDownload: { required: false, default: false },
  },
  data() {
    return {
      cacheFilters: {},
      tableGraphId: "table-graph-" + Math.floor(Math.random() * 1000000 + 1),
      basicExportConfirmVisible: false,
      exportModalVisible: false,
      typeFilters: {
        daterange: (val) => {
          return val[0] + " ile " + val[1] + " arası";
        },
        text: (val) => {
          return val;
        },
        select: (val) => {
          return val;
        },
        user: (val) => {
          return val.name;
        },
        form: (val) => {
          return val.name;
        },
        number: (val) => {
          return val.number;
        },
        queue: (val) => {
          return val.name;
        },
        call_list: (val) => {
          return val.name;
        },
        result_code: (val) => {
          return val.name;
        },
        default: (val) => {
          return val;
        },
      },
      total: null,
      runningAction: false,
      filterLoaded: false,
      hasRequiredFilters: true,
      requiredFilters: [],
      errors: [],
      loadErrors: [],
      filterVisible: false,
      test: "",
      multipleSelection: [],
      loading: false,
      items: [],
      selectAll: false,
      selected: [],
      toolbar: {
        checkAll: false,
      },
      pagination: {
        current_page: 1,
        per_page: 15,
        total: 0,
      },
      search: {
        key: "",
        timeout: null,
      },
      selectedFilters: {},
      onlySelected: true,
      action: {
        count: 0,
        status: false,
        active: "",
        modalVisible: false,
        percent: 23,
      },
      i: 0,
      archived: false,
      defaultActions: this.deletable
        ? {
            delete: {
              method: "delete",
              endpoint: "/:id",
              parameters: {},
              name: this.$t("delete"),
              permission: "destroy",
              confirmTitle: this.$t("component.table.delete_confirm_title"),
              confirmText: this.$t(
                "component.table.delete_confirm_description"
              ),
              description: "",
              icon: "trash",
              withArchived: false,
            },
          }
        : {},
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
    createText: function () {},
    exportable() {
      if (localStorage.getItem("export")) {
        return this.exportRemainingTime === 0;
      }
      return true;
    },
    exportRemainingTime() {
      if (localStorage.getItem("export")) {
        let time = new Date().getTime() - localStorage.getItem("export");
        let remaining = Math.floor((60000 - time) / 1000);
        if (remaining > 0) {
          return remaining;
        }
      }
      return 0;
    },
  },
  created() {
    this.cacheFilters = this.filters || {};
    if (this.$route.query.page) {
      let page = JSON.parse(atob(this.$route.query.page));
      this.pagination.per_page = page.per_page;
      this.pagination.current_page = page.current_page;
    }
    this.checkGetFilters();
    this.checkRequiredFilters(() => {
      this.getData();
    });
    if (this.actions !== {})
      this.defaultActions = { ...this.actions, ...this.defaultActions };
  },
  methods: {
    anyHasAction(key) {
      let has = false;
      this.selected.forEach((row) => {
        if (!this.hideWithRequires(this.defaultActions[key], row)) {
          has = true;
          return true;
        }
      });
      return has;
    },
    hasActions(row) {
      let has = false;
      Object.keys(this.defaultActions).forEach((key) => {
        if (!this.hideWithRequires(this.defaultActions[key], row)) {
          has = true;
          return true;
        }
      });
      return has;
    },
    checkGetFilters() {
      // this.filters = this.$route.query.filters
      //   ? JSON.parse(this.$route.query.filters)
      //   : this.$route.query.filters;
      this.pagination.current_page =
        this.$route.query.current_page || this.pagination.current_page;
      this.pagination.per_page =
        this.$route.query.per_page || this.pagination.per_page;
    },
    showExportModal() {
      this.exportModalVisible = true;
    },
    hideExportModal() {
      this.exportModalVisible = false;
    },
    sendExportRequest() {
      let prepareFilters = this.$api.prepareFilters(this.filters);
      let endpoint = this.endpoint;
      this.$api.get(
        endpoint + "?export=",
        {
          ...prepareFilters,
          page: this.pagination.current_page,
          per_page: this.pagination.per_page,
        },
        (response) => {
          this.$message.success(this.$t("component.table.export_success"));
          localStorage.setItem("export", new Date().getTime());
          this.hideExportModal();
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
        }
      );
    },
    getSelectedFiltersCount() {
      let count = 0;
      Object.keys(this.filters).forEach((key) => {
        if (this.filters[key].value) {
          count++;
        }
      });
      return count;
    },
    getFilterLabel(filter) {
      if (
        this.typeFilters[filter.type] &&
        typeof this.typeFilters[filter.type] !== "undefined"
      )
        return this.typeFilters[filter.type](filter.value);
      else return this.typeFilters.default(filter.value);
    },
    checkRequiredFilters(handle = () => {}) {
      Object.keys(this.filters).forEach((key) => {
        if (this.filters[key].required) {
          this.requiredFilters.push(this.filters[key]);
        }
      });
      if (this.requiredFilters.length === 0) {
        this.hasRequiredFilters = false;
        handle();
      } else {
        this.hasRequiredFilters = true;
      }
    },
    handleAction(data) {
      this.selected = [data.item];
      this.actionModal(data.key);
    },
    changeArchived(status) {
      this.archived = status;
    },
    hideWithRequires(actions, row) {
      if (!actions.parameters) return false;
      let hide = false;
      Object.keys(actions.parameters).forEach((key) => {
        if (row[key] == actions.parameters[key]) {
          hide = true;
        }
      });
      return hide;
    },
    download(all = false) {
      let data = [];
      if (this.beforeDownload) {
        data = this.beforeDownload(all ? this.items : this.selected);
      } else {
        data = all ? this.items : this.selected;
      }
      const fileName =
        this.$t("modules." + this.$route.meta.key) +
        " " +
        new Date().toISOString().substring(0, 10) +
        ".xlsx";
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(
        wb,
        ws,
        this.$t("modules." + this.$route.meta.key)
      );
      XLSX.writeFile(wb, fileName);
      this.hideExportModal();
    },
    close() {
      this.action.modalVisible = false;
      this.errors = null;
    },
    toggleSelection(rows) {
      if (rows) {
        rows.forEach((row) => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
    handleSelectionChange(val) {
      this.selected = val;
    },
    archivedChange() {
      this.selectAll = false;
      this.selected = [];
      this.getData();
    },
    actionModal(action) {
      this.action.percent = 0;
      this.action.active = action;
      this.action.modalVisible = true;
    },
    cancelAction() {
      this.action.modalVisible = false;
    },
    async runAction() {
      if (this.selected.length > 0) {
        this.action.status = true;
        this.action.count = this.selected.length;
        this.i = 0;
        this.clearErrors();
        for (const item of this.selected) {
          /*
           * Run Action
           * */
          let id = item.id;
          let selectedAction = this.defaultActions[this.action.active];
          this.i++;
          let payload = {};
          Object.keys(
            this.defaultActions[this.action.active].payload || []
          ).forEach((item) => {
            payload[item] =
              this.defaultActions[this.action.active].payload[item].value;
          });
          this.$api[selectedAction.method](
            this.endpoint + selectedAction.endpoint.replace(":id", id),
            { ...selectedAction.parameters, ...payload },
            (response) => {
              this.setPercent(this.i);
            },
            (status, response) => {
              this.setError(id, response);
              this.setPercent(this.i);
            }
          );
          await this.sleep(600);
        }
      } else {
        this.clear();
      }
    },
    clearErrors() {
      this.errors = [];
    },
    setError(id, error) {
      let item = this.items.find((item) => {
        return item.id === id;
      });
      this.errors.push({
        field: item,
        data: error,
      });
    },
    sleep(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    },
    setPercent(i) {
      let percent = Math.ceil((i / this.action.count) * 100);
      if (percent === 100) {
        //if (this.selected.length != this.errors.length)
        this.refresh();
        this.selectAll = false;
        this.selected = [];
        setTimeout(() => {
          this.action.status = false;
          if (this.errors.length === 0) {
            this.action.modalVisible = false;
          }
        }, 1000);
      }
      this.action.percent = percent;
    },
    // clear() {
    //   this.errors = [];
    //   this.selectAll = false;
    //   //this.selected = [];
    //   Object.keys(this.defaultActions[this.action.active].payload).forEach(
    //     (item) => {
    //       this.defaultActions[this.action.active].payload[item].value = null;
    //     }
    //   );
    //   this.action.status = false;
    //   this.action.modalVisible = false;
    // },
    clear() {
      this.errors = [];
      this.selectAll = false;
      try {
        if (this.defaultActions[this.action.active]) {
          Object.keys(this.defaultActions[this.action.active].payload).forEach(
            (item) => {
              this.defaultActions[this.action.active].payload[item].value =
                null;
            }
          );
        }
      } catch (e) {
        console.log(e);
      }
      this.action.status = false;
      this.action.modalVisible = false;
    },
    isSelected(id) {
      return this.selected.includes(id);
    },
    analysis() {},
    clearFilters() {
      this.pagination = {
        current_page: 1,
        per_page: 15,
        total: 0,
      };
      Object.keys(this.filters).forEach((key) => {
        this.filters[key].value = null;
      });
      this.$refs.tableSmartSearch.clearFilters();
    },
    handleChangeSmartTable(filters) {
      this.pagination = {
        current_page: 1,
        per_page: 15,
        total: 0,
      };
      this.cacheFilters = filters;
      this.getData(filters);
    },
    handleChangeSize() {
      this.pagination.current_page = 1;
      this.getData(this.$api.prepareFilters(this.cacheFilters));
      window.scrollTo(0, 0);
    },
    handleChangePagination() {
      this.getData(this.$api.prepareFilters(this.cacheFilters));
      window.scrollTo(0, 0);
    },
    getData(filters = {}) {
      this.loading = true;
      this.items = [];
      Object.keys(filters).forEach((key) => {
        if (this.filters[key]?.value) {
          this.filters[key].value =
            filters[key] && filters[key]?.value
              ? filters[key].value
              : filters[key];
        }
      });
      let prepareFilters =
        Object.keys(filters).length > 0 ? { ...filters } : { ...this.filters };
      let preparedFilters = this.$api.prepareFilters(prepareFilters);
      let endpoint = this.endpoint;

      if (!this.compact) {
        this.$router.replace({
          path: this.$route.path,
          query: {
            ...this.$route.query,
            page: btoa(
              JSON.stringify({
                per_page: this.pagination.per_page,
                current_page: this.pagination.current_page,
              })
            ),
          },
        });
      }

      // Object.keys(this.filters).forEach((key) => {
      //   endpoint = endpoint.replace(":" + key, this.filters[key].value);
      // });
      this.$api.get(
        endpoint,
        {
          ...preparedFilters,
          page: this.pagination.current_page,
          per_page: this.pagination.per_page,
          q: this.search.key,
          archived: this.archived,
        },
        (response) => {
          this.loadErrors = [];
          this.loadData(response.data);
        },
        (code, errors) => {
          this.loadErrors = errors;
          this.loading = false;
        }
      );
    },
    loadData(response) {
      this.loading = false;
      this.items = response.data || response;
      this.total = response.total || null;
      this.$emit("loaded", response);
      if (typeof response.meta !== "undefined") {
        this.pagination.total = response.meta.total;
      } else {
        this.pagination.total = this.items.length;
      }
    },
    setUrl() {},
    refresh() {
      this.getData(this.$api.prepareFilters(this.cacheFilters));
    },
  },
};
</script>
<style>
.el-table__body-wrapper tr:not(.el-table__row) td {
  border-radius: 14px !important;
}

.el-pagination {
  text-align: right;
  padding: 0 !important;
}
.el-pagination__sizes {
  margin-right: 0 !important;
}

.app-table {
  position: relative;
  padding-bottom: 30px;
  min-height: calc(100vh - 120px);
}

.app-table-loading {
  height: auto;
  position: absolute;
  top: calc(50vh - 175px);
  left: 50%;
  font-size: 25px;
}

.loading {
  height: 32px !important;
  width: 32px !important;
}

.app-table .el-checkbox__inner {
  height: 17px;
  width: 17px;
  border-radius: 5px;
}

.app-table .el-checkbox__inner::after {
  height: 11px;
  left: 7px;
}

.app-table .el-checkbox {
  margin-bottom: 0 !important;
  height: auto;
}

.app-table .app-table-landing {
  text-align: center;
}

.app-table .app-table-landing-left {
  width: 50%;
  float: left;
}

.app-table .app-table-landing-left div > img {
  max-width: 100%;
}

.app-table .app-table-landing-right {
  padding-top: 100px;
  width: 50%;
  float: left;
  color: #99a0ac;
  font-weight: 400;
}

.app-table .app-table-landing-cover {
  width: 350px;
}

.app-table-landing-right .app-table-landing-cover {
  float: left;
  text-align: left;
  padding-left: 20px;
}

.app-table-landing-left .app-table-landing-cover {
  float: right;
}

.app-table-pagination {
  position: absolute;
  bottom: 0;
  left: 0;
  display: block;
  width: 100%;
  padding: 1rem 0 0.2rem 0;
}

@media only screen and (max-width: 550px) {
  .el-pagination__total.is-first {
    display: none !important;
  }
  .app-table-pagination {
    zoom: 0.9;
  }
}

@media only screen and (max-width: 390px) {
  .el-pagination.is-background .btn-next,
  .el-pagination.is-background .btn-prev,
  .el-pagination.is-background .el-pager li {
    margin: 0px !important;
  }
}

.app-table-pagination .el-input__icon {
  line-height: 214px !important;
}

.app-table-pagination .el-input__inner,
.app-table-pagination .el-button {
  border: 0 !important;
}

.app-module-toolbar .el-input__inner {
}

.app-table-create {
  position: absolute;
  top: -83px;
  right: -2px;
}

.app-table-create .el-button.el-button--primary {
}

.app-module-modal.app-module-modal-settings .page-hero {
  width: 320px !important;
}

.app-table .el-checkbox__label {
  display: none;
}

.app-table .el-date-range-picker {
  z-index: 99999 !important;
}

.el-select-dropdown {
  z-index: 99999 !important;
}

.el-table {
  z-index: 0;
  background: inherit !important;
}

.el-table tr {
  background: transparent;
}

.app-table .el-table__body {
  border-collapse: separate !important;
}
.app-table .el-table__row:nth-child(odd) .el-table__cell {
  @apply bg-gray-100 dark:bg-dark-800 !important;
}
.app-table .el-table__row:hover .el-table__cell {
  @apply bg-white dark:bg-black !important;
}
.app-table .el-table__row {
  transform: scale(1);
}

.app-table .el-table__fixed,
.el-table__fixed-right {
  box-shadow: 0 0 20px -7px rgba(0, 0, 0, 0.06);
}

.app-table .el-table th:first-child {
  padding-left: 1.25rem !important;
}

.app-table .el-table th:last-child {
  padding-right: 1.25rem !important;
}
.app-table .el-table__row td {
  width: auto;
  padding: 0.6rem 0 0.6rem 0.6rem;
  border: 0;
}

.app-table .el-table__row td:first-child .cell {
  padding-right: 0 !important;
}

.app-table .el-table__row td:first-child {
  border-top-left-radius: 12px;
  border-bottom-left-radius: 12px;
  padding-left: 1.25rem !important;
}

.app-table .el-table__row td:last-child {
  border-top-right-radius: 12px;
  border-bottom-right-radius: 12px;
  padding-right: 1.25rem !important;
}
.app-table .el-table .cell {
  padding-top: 0.2rem !important;
  padding-bottom: 0.2rem !important;
}
.app-table .el-table .el-table__header thead tr {
}

.bg-dark .el-table__row.hover-row td {
}
.el-table__row.hover-row td {
}

.app-table .el-table th {
  background: inherit !important;
  font-size: 12px !important;
  letter-spacing: 1px;
  text-transform: uppercase;
  font-weight: 400;
  padding: 5px 0.7rem !important;
}

.app-table .el-table th.is-leaf {
  border-bottom: 0 !important;
}

.app-table .el-table .cell {
  padding: 0;
}

.sub-item {
  margin-top: -5px;
  display: block;
}

.app-table .el-table__empty-block {
  display: none;
}

.app-table .el-table::before {
  visibility: hidden;
}

.app-table .app-table-toolbar {
}

.app-table-filter-bar .app-module-toolbar {
  border-radius: 10px;
  padding: 5px;
  box-sizing: border-box !important;
  margin: 0;
}

.app-table-filter-bar .app-module-toolbar .el-radio-button__inner {
  box-shadow: none !important;
  border: 0;
  background: transparent;
}

.el-radio-button__original-radio:checked + .el-radio-button__inner {
  background: #fff;
  border-radius: 14px;
  color: #444;
  box-shadow: 0 0 6px -2px rgba(0, 0, 0, 0.1) !important;
}

.app-table-filter-bar .app-module-toolbar > * {
}

.app-table-filter-bar button.btn-white {
  border: 1px solid transparent !important;
}

.app-table-filter-bar .btn-icon {
  border-radius: 100px !important;
}
.app-table-filter-bar button {
  border-radius: 14px;
  box-shadow: none !important;
}

.app-table-filter-search .el-input__inner,
.app-table-filter-search .el-input__inner:active,
.app-table-filter-search .el-input__inner:focus {
  border: 1px solid transparent !important;
  background: inherit !important;
  box-shadow: none !important;
}

.app-table-filter-search .el-input-group__prepend,
.app-table-filter-search .el-input-group__append {
  border: 0;
  padding: 0;
  background: transparent;
}

.app-table-filter .app-form-row {
  width: calc(100% + 24px);
  margin-left: -12px;
  padding: 0 12px;
}

.actions button {
  height: 40px;
  border-radius: 10px;
  border: 0;
  box-sizing: border-box !important;
  margin: 0 10px 0 0;
}
.app-table .el-table__expanded-cell {
  padding: 1rem 1rem !important;
}
.app-table .el-table__row.expanded {
  margin-bottom: -20px !important;
}
.app-table .el-table__fixed-right::before,
.el-table__fixed::before {
  background-color: transparent !important;
}
.btn-toolbar .btn-icon {
  line-height: 114px;
  height: 114px;
  width: 114px;
  font-size: 10px;
  padding: 0 !important;
  margin-left: 5px;
}
.btn-toolbar {
  height: 214px !important;
  line-height: 214px !important;
  width: auto !important;
  border: 0 !important;
  padding: 0 0.5rem 0 0.75rem !important;
  font-size: 12px;
  display: inline-block;
  cursor: pointer;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  margin-bottom: 0 !important;
}
.btn-toolbar:hover {
}
.el-pagination.is-background .btn-next,
.el-pagination.is-background .btn-prev,
.el-pagination.is-background .el-pager li {
  background: transparent;
}
.el-pagination.is-background .el-pager li:not(.disabled).active {
  border-radius: 20px;
}
@media only screen and (max-width: 768px) {
  .app-table .el-table .cell {
    width: max-content !important;
    white-space: nowrap;
  }
  .el-table tr {
    display: inherit;
  }
}
</style>
