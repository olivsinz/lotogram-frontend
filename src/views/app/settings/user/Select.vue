<template>
  <app-radio-button
    type="list"
    ref="user"
    :multiple="false"
    v-model="val"
    source="users"
    :label="['user_name']">
    <template v-slot:default="props">
      <app-modal-form-row
        :header="props.row.title.name"
        :main="props.row.name"
        :footer="props.row.email"
        icon="user">
        <div
          @click="edit(props.row)"
          class="w-auto flex items-center cursor-pointer text-gray-500 dark:text-dark-400 hover:text-indigo-500">
          <app-icon class="text-lg" name="edit"></app-icon>
        </div>
        <div
          @click="remove(props.row)"
          class="w-auto flex items-center cursor-pointer text-gray-500 dark:text-dark-400 hover:text-red-500">
          <app-icon class="text-lg" name="remove"></app-icon>
        </div>
      </app-modal-form-row>
    </template>
  </app-radio-button>
  <div
    @click="showNew()"
    class="rounded-2xl mt-3 cursor-pointer transition-all duration-200 border border-gray-200 p-4 py-5 hover:border-indigo-500">
    <h2 class="font-bold">
      <app-icon name="plus" class="ml-1 mr-4 text-indigo-500"></app-icon>
      {{ $t("modules.user.store") }}
    </h2>
  </div>
  <Portable
    v-model="visible"
    :form-template="formTemplate"
    :form-component="formComponent"
    :form="form"
    :form-steps="2"
    module="user"
    endpoint="users"
    @add="handleSave()"
    @update="handleUpdate()">
  </Portable>
</template>
<script>
import Portable from "@/components/module/Portable";
import FormPreview from "@/views/app/settings/user/Form";

const formTemplate = {
  id: null,
  name: null,
  is_save: false,
};

export default {
  components: {
    Portable,
  },
  props: {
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
      form: {},
      formComponent: FormPreview,
      formTemplate: formTemplate,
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
    edit(form) {
      this.visible = true;
      this.form = {
        ...form,
      };
    },
    refresh() {
      this.$refs.user.refresh();
    },
    handleSave(form) {
      this.refresh();
    },
    handleUpdate() {
      this.refresh();
    },
    showNew() {
      this.visible = true;
    },
  },
};
</script>
