<template>
  <div class="inline-block">
    <app-button
      v-if="!this.$slots.reference"
      @click="showDialog()"
      color="default"
      suffix-icon="plus">
      {{ name }}
    </app-button>
    <div @click="showDialog()" v-else>
      <slot name="reference"></slot>
    </div>
    <Modal z-index="40" v-model="modalVisible" size="medium">
      <template #header>
        <div class="p-5 pb-0">
          <h5 class="text-lg font-bold">{{ name }}</h5>
          <div class="mt-3">
            <el-input
              class="mb-3"
              prefix-icon="el-icon-search"
              v-model="search"
              placeholder="Ara"
              size="small"
              @input="getSearchedItems"></el-input>
          </div>
        </div>
      </template>

      <div class="p-5">
        <!-- v-if="hasItem(item.id)"-->
        <div class="flex mb-4" v-for="(item, key) in searchedItems">
          <div class="flex-1">
            <slot :row="item"></slot>
          </div>
          <div class="w-auto pt-1">
            <app-button
              v-if="!isSelected(item.id)"
              type="secondary"
              @click="selectItem(item)"
              suffix-icon="check">
              {{ $t("select") }}
            </app-button>
            <app-button v-else @click="remove(item.id)" suffix-icon="times">{{
              $t("remove")
            }}</app-button>
          </div>
        </div>
      </div>

      <template #footer>
        <div class="p-5 bg-gray-50 dark:bg-dark-800 border-gray-100">
          <app-information class="mb-6" v-model="errors"></app-information>
          <div class="mb-3">
            <app-button color="default" @click="selectAll()">
              <span v-if="this.selected.length !== this.items.length">{{
                $t("select_all")
              }}</span>
              <span v-else>{{ $t("unselect_all") }}</span>
            </app-button>
            <small
              class="font-gray-500 ml-3 font-medium"
              v-if="selected.length > 0"
              >{{ selected.length }} {{ $t("item_selected") }}</small
            >
          </div>
          <div class="flex space-x-3">
            <app-button
              :fulled="true"
              color="default"
              size="lg"
              @click="modalVisible = false">
              {{ $t("cancel") }}
            </app-button>
            <app-button
              size="lg"
              :fulled="true"
              :loading="loading"
              @click="add()">
              {{ $t("save") }}
            </app-button>
          </div>
        </div>
      </template>
    </Modal>
  </div>
</template>
<script>
import Modal from "../../components/app/Modal.vue";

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
    title: {
      required: false,
      default: false,
    },
    card: {
      required: false,
      default: false,
    },
    endpoint: {
      required: false,
      default: false,
    },
    modelValue: {
      required: false,
      default: {},
    },
    actionEndpoint: {
      required: false,
      default: false,
    },
    actionMethod: {
      required: false,
      default: "put",
    },
    actionField: {
      required: false,
      default: false,
    },
    noAction: {
      required: false,
      default: false,
    },
    multiple: {
      required: false,
      default: true,
    },
  },
  data() {
    return {
      search: "",
      timeout: false,
      modalVisible: false,
      items: [],
      selected: [],
      loading: false,
      cache: [],
      errors: [],
    };
  },
  created() {},
  computed: {
    searchedItems() {
      if (this.searchType != "" && this.searchType == "internal") {
        return this.items.filter(
          (item) =>
            item.name.toLowerCase().includes(this.search) ||
            item.description.toLowerCase().includes(this.search)
        );
      } else {
        return this.items;
      }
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
    selectItem(item) {
      if (!this.multiple) {
        this.selected = [];
      }
      this.selected.push(item);
    },
    add() {
      if (
        this.actionEndpoint &&
        this.actionField &&
        this.actionMethod &&
        !this.noAction
      ) {
        this.loading = true;
        let form = {};
        let data = [];
        this.selected.forEach((item) => {
          data.push(item.id);
        });
        form[this.actionField] = data;
        this.$api[this.actionMethod](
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
      } else {
        this.values = this.selected;
        this.selected = [];
        this.modalVisible = false;
        this.loading = false;
        this.$emit("change", this.values);
      }
    },
    remove(id) {
      let findKey = null;
      this.selected.forEach((item, key) => {
        if (item.id === id) findKey = key;
      });
      return this.selected.splice(findKey, 1);
    },
    isSelected(id) {
      let find = false;
      this.selected.forEach((item) => {
        if (item.id === id) find = true;
      });
      return find;
    },
    hasValue(id) {
      let find = false;
      this.values.forEach((item) => {
        if (item.id === id) find = true;
      });
      return find;
    },
    getSearchedItems() {
      if (this.searchType == "external") {
        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => {
          this.getItems();
        }, 600);
      }
    },
    getItems() {
      this.loading = true;
      this.$api.get(
        this.endpoint,
        { name: this.search, per_page: 1000 },
        (response) => {
          this.items = response.data.data;
          this.loading = false;
        }
      );
    },
    hasItem(id) {
      let find = this.values.find((item) => {
        return item.id === id;
      });
    },
    selectedIncludes(id) {},
    showDialog() {
      this.cache = [...this.values];
      this.selected = [...this.values];
      this.getItems();
      this.modalVisible = true;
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
