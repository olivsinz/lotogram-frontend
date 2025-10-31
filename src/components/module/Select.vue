<template>
  <app-radio-button
    type="list"
    ref="result"
    :multiple="false"
    v-model="val"
    :source="'result-codes?shortly=&owner=' + ownerType"
    :label="['account_name']">
    <template v-slot:default="props">
      <div class="flex group items-center gap-4">
        <div class="w-auto flex items-center">
          <app-icon class="text-2xl text-indigo-400" name="tag"></app-icon>
        </div>
        <div class="flex-1">
          <span class="block font-bold text-sm">
            {{ props.row.name }}
          </span>
          <small class="text-gray-500">
            {{ props.row.description }}
          </small>
        </div>
        <div
          @click="edit(props.row)"
          class="group-hover:flex hidden w-auto items-center cursor-pointer text-gray-500 dark:text-dark-400 hover:text-indigo-500">
          <app-icon class="text-md" name="edit"></app-icon>
        </div>
        <div
          @click="remove(props.row)"
          class="group-hover:flex hidden w-auto items-center cursor-pointer text-gray-500 dark:text-dark-400 hover:text-red-500">
          <app-icon class="text-md" name="trash"></app-icon>
        </div>
      </div>
    </template>
  </app-radio-button>
  <div
    @click="showNew()"
    class="rounded-2xl mt-3 cursor-pointer transition-all duration-200 border border-gray-200 p-4 py-5 hover:border-indigo-500">
    <h2 class="text-sm">
      <app-icon name="plus" class="ml-1 mr-4 text-indigo-500"></app-icon>
      {{ $t("modules.result_code.store") }}
    </h2>
  </div>
  <Portable
    mode="modal"
    size="small"
    v-model="visible"
    :form-template="formTemplate"
    :form-component="formComponent"
    :form="form"
    :form-steps="1"
    module="result_code"
    endpoint="result-codes"
    @add="handleSave()"
    @update="handleUpdate()">
  </Portable>
</template>
<script>
const formTemplate = {
  id: null,
};

import FormPreview from "./Form";

export default {
  data() {
    return {
      formTemplate: formTemplate,
      formComponent: FormPreview,
    };
  },
};
</script>
