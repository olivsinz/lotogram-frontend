<template>
  <div class="inline-block">
    <div @click="showDialog()">
      <app-badge
        class="mr-3 mb-3 cursor-pointer font-semibold"
        prefix-icon="plus"
        color="primary"
        :label="$t('view.user.permissions_select')"
        size="small"></app-badge>
    </div>
    <Modal :scrollable="false" z-index="40" v-model="modalVisible" size="large">
      <template #header>
        <div class="p-5 py-5 border-b border-gray-100">
          <app-title icon="user-shield">{{ name }}</app-title>
          <div class="mt-5">
            <el-input
              :clearable="true"
              v-model="search"
              :placeholder="$t('search')"
              size="small"
              @input="setGroups">
              <template #prefix>
                <app-icon name="search"></app-icon>
              </template>
            </el-input>
          </div>
        </div>
      </template>
      <div class="h-full flex">
        <div
          class="w-full sm:w-60 md:w-72 h-full flex flex-col border-r border-gray-100"
          :class="activeMenu.length > 0 ? 'hidden sm:flex' : 'flex'">
          <app-skeleton v-if="loading" class="m-5"></app-skeleton>
          <nav v-else class="flex-1 border-b border-gray-100 overflow-auto p-5">
            <h5
              class="flex h-10 items-center text-gray-500 dark:text-dark-400 text-xs mb-4">
              <span class="flex-1 uppercase tracking-wider">
                {{ $t("menu") }}
              </span>
              <span class="w-auto">
                <app-badge
                  :prefix-icon="
                    this.selected.length !== this.items.length
                      ? 'plus'
                      : 'minus'
                  "
                  type="text"
                  class="float-right cursor-pointer font-medium text-indigo-500"
                  @click="selectAll()">
                  <span v-if="this.selected.length !== this.items.length">{{
                    $t("select_all")
                  }}</span>
                  <span v-else>{{ $t("unselect_all") }}</span>
                </app-badge></span
              >
            </h5>
            <app-empty v-if="groups.length == 0"></app-empty>
            <ul v-else>
              <li
                v-for="(item, key) in groups"
                :key="key"
                :class="[
                  key === activeMenu
                    ? 'text-indigo-600 bg-indigo-200  bg-opacity-50 dark:bg-indigo-900 dark:bg-opacity-25 dark:text-white'
                    : 'text-gray-900 dark:text-white hover:bg-gray-100 hover:bg-opacity-50 hover:text-black',
                  'group cursor-pointer transition-all font-normal duration-500 flex items-center px-4 py-3 text-sm rounded-lg last:mb-4',
                ]"
                @click="setActive(key, item)">
                <!-- <app-icon
                  type="light"
                  :name="item.icon"
                  :class="[
                    key === activeMenu
                      ? 'text-teal-500 text-indigo-500 dark:text-white group-hover:text-teal-500'
                      : 'text-gray-400 group-hover:text-indigo-500 dark:text-gray-300 dark:group-hover:text-gray-200',
                    'flex-shrink-0 -ml-1 mr-5 text-lg',
                  ]"></app-icon> -->
                <span
                  class="truncate"
                  :class="[
                    key === activeMenu ? 'text-indigo-700 dark:text-white' : '',
                  ]">
                  {{ $t("view.user.groups." + key) }}
                </span>
              </li>
            </ul>
          </nav>
        </div>
        <div
          class="flex-1 overflow-auto h-full flex flex-col"
          :class="activeMenu.length > 0 ? 'flex' : 'hidden sm:flex'">
          <div class="h-auto p-5 border-b border-gray-100">
            <div
              @click="checkActiveMenu"
              class="w-fit sm:hidden flex justify-center items-center mb-2">
              <app-icon name="arrow-left" class="mr-2"></app-icon>
              {{ $t("back") }}
            </div>
            <app-title icon="key"
              >{{ $t("view.user.groups." + activeMenu) }}
              <template #action>
                <app-badge
                  :prefix-icon="
                    !checkGroupSelected(searchedItems) ? 'plus' : 'minus'
                  "
                  type="text"
                  class="float-right font-medium text-indigo-500">
                  <div
                    class="cursor-pointer"
                    @click="selectGroup(searchedItems)"
                    v-if="!checkGroupSelected(searchedItems)">
                    <span class="hidden md:block">{{
                      $t("select_all_group", {
                        group: $t("view.user.groups." + activeMenu),
                      })
                    }}</span>
                    <span class="block md:hidden">{{ $t("select_all") }}</span>
                  </div>
                  <div
                    class="cursor-pointer"
                    @click="unselectGroup(searchedItems)"
                    v-else>
                    <span class="hidden md:block">{{
                      $t("unselect_all_group", {
                        group: $t("view.user.groups." + activeMenu),
                      })
                    }}</span>
                    <span class="block md:hidden">{{
                      $t("unselect_all")
                    }}</span>
                  </div>
                </app-badge>
              </template>
            </app-title>
          </div>
          <div id="keyBody" class="flex-1 h-full p-6 overflow-auto">
            <app-skeleton v-if="loading"></app-skeleton>
            <app-empty v-else-if="searchedItems.length == 0"></app-empty>
            <div
              v-else
              class="flex group mb-4"
              v-for="(item, key) in searchedItems">
              <div class="flex-1">
                <h2 class="font-medium capitalize">
                  {{ item.name }}
                  <el-tooltip :content="item.key">
                    <app-icon
                      class="ml-3 hidden group-hover:inline-block cursor-pointer"
                      name="key"></app-icon>
                  </el-tooltip>
                </h2>
                <span class="block text-gray-500 dark:text-dark-400">
                  <app-badge prefix-icon="messages" class="mr-3" type="text">{{
                    item.description
                  }}</app-badge>
                </span>
              </div>
              <div class="w-auto pt-1">
                <app-badge
                  v-if="!isSelected(item.id)"
                  color="default"
                  class="cursor-pointer"
                  @click="selectItem(item)"
                  prefix-icon="check">
                  {{ $t("select") }}
                </app-badge>
                <app-badge
                  v-else
                  color="primary"
                  class="cursor-pointer"
                  @click="remove(item.id)"
                  prefix-icon="times"
                  >{{ $t("selected") }}</app-badge
                >
              </div>
            </div>
          </div>
          <div class="h-auto border-t border-gray-100">
            <div class="px-5 pt-5">
              <span class="text-gray-500 font-normal"
                >{{ selected.length }} {{ $t("item_selected") }}</span
              >
            </div>

            <div class="p-5">
              <app-information class="mb-6" v-model="errors"></app-information>
              <div class="flex space-x-3">
                <app-button
                  :rounded="true"
                  size="lg"
                  :fulled="true"
                  :loading="loading"
                  @click="add()">
                  {{ $t("save") }}
                </app-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>
<script>
import Modal from "@/components/app/Modal.vue";

export default {
  components: {
    Modal,
  },
  props: {
    searchType: {
      required: false,
      default: "external",
    },
    name: {
      required: false,
      default: false,
    },
    modelValue: {
      required: false,
      default: {},
    },
    multiple: {
      required: false,
      default: true,
    },
    actionEndpoint: {
      required: true,
    },
  },
  data() {
    return {
      activeMenu: "all",
      prefix: "",
      search: "",
      timeout: false,
      modalVisible: false,
      items: [],
      selected: [],
      loading: false,
      cache: [],
      errors: [],
      groups: {},
    };
  },
  created() {},
  computed: {
    searchedItems() {
      return this.items.filter(
        (item) =>
          (item.key.toLowerCase().includes(this.search.toLowerCase()) ||
            item.name.toLowerCase().includes(this.search.toLowerCase()) ||
            item.description
              .toLowerCase()
              .includes(this.search.toLowerCase())) &&
          item.key.startsWith(this.prefix)
      );
    },
    values: {
      get() {
        if (!this.multiple) {
          return this.modelValue ? [this.modelValue] : [];
        }
        return this.modelValue;
      },
      set(value) {
        if (!this.multiple) {
          this.$emit("update:modelValue", value[0] ? value[0] : null);
        } else {
          this.$emit("update:modelValue", value);
        }
      },
    },
  },
  methods: {
    checkActiveMenu() {
      this.activeMenu = "";
    },
    selectItem(item) {
      if (!this.multiple) {
        this.selected = [];
      }
      this.selected.push(item);
    },
    setActive(key, item) {
      this.activeMenu = key;
      this.prefix = item.prefix;
      this.search = "";
      let element = document.getElementById("keyBody");
      element.scrollTop = 0;
    },
    add() {
      this.loading = true;
      let form = {};
      let data = [];
      this.selected.forEach((item) => {
        data.push(item.id);
      });
      form["permissions"] = data;
      this.$api.put(
        this.actionEndpoint,
        form,
        () => {
          this.values = this.selected;
          this.selected = [];
          this.modalVisible = false;
          this.loading = false;
          this.$emit("change", this.values);
          this.errors = [];
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
        }
      );
    },
    remove(id) {
      this.selected = this.selected.filter((item) => item.id !== id);
      // let findKey = null;
      // this.selected.forEach((item, key) => {
      //   if (item.id === id) findKey = key;
      // });
      // return this.selected.splice(findKey, 1);
    },
    isSelected(id) {
      let find = false;
      this.selected.forEach((item) => {
        if (item.id === id) find = true;
      });
      return find;
    },
    getItems() {
      this.loading = true;
      this.$api.get("permissions", { shortly: "" }, (response) => {
        this.items = response.data.data;
        this.loading = false;
        this.setGroups();
      });
    },
    setGroups() {
      this.activeMenu = "all";
      this.prefix = "";
      this.groups = {};
      this.groups.all = {
        prefix: "",
        children: [],
      };
      this.searchedItems.forEach((item) => {
        let parts = item.key.split(".");
        let group = parts[1] ? parts[0] : "other";
        if (!this.groups[group]) {
          this.groups[group] = { prefix: group + ".", children: [] };
        }
        this.groups[group].children.push(item);
      });
    },
    showDialog() {
      this.activeMenu = "all";
      this.prefix = "";
      this.search = "";
      this.cache = [...this.values];
      this.selected = [...this.values];
      this.getItems();
      this.modalVisible = true;
    },
    selectGroup(items) {
      // this.selected = [];
      // this.$nextTick(() => {
      //   this.selected = [...this.selected, ...items];
      // });
      items.forEach((item) => {
        this.$nextTick(() => {
          this.selectItem(item);
        });
      });
    },
    unselectGroup(items) {
      items.forEach((item) => {
        this.$nextTick(() => {
          this.remove(item.id);
        });
      });
    },
    checkGroupSelected(items) {
      let find = true;
      items.forEach((item) => {
        if (!this.isSelected(item.id)) find = false;
        return;
      });
      return find;
    },
    selectAll() {
      if (this.selected.length === this.items.length) {
        this.selected = [];
      } else {
        this.selected = this.items;
      }
    },
  },
};
</script>
