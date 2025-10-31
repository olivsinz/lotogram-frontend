<template>
  <app-radio-button
    type="list"
    ref="addresses"
    :multiple="false"
    v-model="val"
    @list-load="handleDeliveryListLoad"
    :source="'me/addresses?type=' + type"
    :label="['name', 'number']">
    <template v-slot:default="props">
      <div class="flex items-center space-x-4">
        <div class="w-auto pt-2">
          <app-icon
            class="text-2xl text-indigo-400"
            name="address-book"></app-icon>
        </div>
        <div class="flex-1">
          <small>
            {{ props.row.district.name }} /
            {{ props.row.city.name }}
          </small>
          <span class="block font-bold mt-1">
            {{ props.row.name }}
          </span>
          <small>
            {{ props.row.address }}
          </small>
        </div>
        <div
          @click="edit(props.row)"
          class="w-auto pt-2 cursor-pointer text-gray-500 dark:text-dark-400 hover:text-indigo-500">
          <app-icon class="text-lg" name="edit"></app-icon>
        </div>
      </div>
    </template>
  </app-radio-button>
  <div
    @click="showNew()"
    class="rounded-2xl mt-4 cursor-pointer transition-all duration-200 border border-gray-200 p-4 py-6 hover:border-indigo-500">
    <h2 class="font-bold">
      <app-icon name="plus" class="ml-1 mr-4 text-indigo-500"></app-icon>
      {{ $t("view.my_address.new_button") }}
    </h2>
  </div>
  <Portable
    v-model="visible"
    :form="form"
    @save="handleSave()"
    @update="handleUpdate()">
  </Portable>
</template>
<script>
import Portable from "@/components/module/Portable";
import Form from "@/views/app/settings/address/Form";
import { modules } from "@/constans/config";

export default {
  components: {
    Portable,
    Form,
  },
  props: {
    module: {
      required: true,
    },
    type: {
      required: false,
      default: "delivery",
    },
    modelValue: {
      required: true,
    },
  },
  data() {
    return {
      visible: false,
      form: {},
    };
  },
  computed: {
    val: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit("update:modelValue", value);
      },
    },
  },
  methods: {
    getModule() {},
    edit(form) {
      this.visible = true;
      this.form = {
        ...form,
      };
    },
    refresh() {
      this.$refs.addresses.refresh();
    },
    handleSave(form) {
      this.refresh();
      this.$emit("save", form);
    },
    handleUpdate() {
      this.refresh();
      this.$emit("update", form);
    },
    showNew() {
      this.visible = true;
    },
  },
};
</script>
