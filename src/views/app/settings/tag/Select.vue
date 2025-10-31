<template>
  <app-radio-button
    type="list"
    ref="tag"
    :multiple="false"
    v-model="val"
    source="tags?shortly"
    :label="['tag_name']">
    <template v-slot:default="props">
      <div class="flex items-center space-x-4">
        <div class="w-auto flex items-center">
          <app-icon
            class="text-2xl text-indigo-400"
            name="user-cowboy"></app-icon>
        </div>
        <div class="flex-1">
          <small>
            {{ props.row.type }}
          </small>
          <span class="block font-bold">
            {{ props.row.name }}
          </span>
          <small>
            {{ props.row.description }}
          </small>
        </div>
        <div
          @click="edit(props.row)"
          class="w-auto flex items-center cursor-pointer text-gray-500 dark:text-dark-400 hover:text-indigo-500">
          <app-icon class="text-lg" name="edit"></app-icon>
        </div>
        <div
          @click="remove(props.row)"
          class="w-auto flex items-center cursor-pointer text-gray-500 dark:text-dark-400 hover:text-red-500">
          <app-icon class="text-lg" name="trash"></app-icon>
        </div>
      </div>
    </template>
  </app-radio-button>
  <div
    @click="showNew()"
    class="rounded-2xl mt-3 cursor-pointer transition-all duration-200 border border-gray-200 p-4 py-5 hover:border-indigo-500">
    <h2 class="font-bold">
      <app-icon name="plus" class="ml-1 mr-4 text-indigo-500"></app-icon>
      {{ $t("modules.tag.store") }}
    </h2>
  </div>
  <Portable
    v-model="visible"
    :form-template="formTemplate"
    :form-component="formComponent"
    :form="form"
    :form-steps="1"
    module="tag"
    endpoint="tags"
    @add="handleSave()"
    @update="handleUpdate()">
  </Portable>
</template>
<script>
import Portable from "@/components/module/Portable";
import FormPreview from "@/views/app/settings/tag/Form";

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
      this.$refs.tag.refresh();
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
