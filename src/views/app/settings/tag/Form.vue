<template>
  <div v-if="step == 1">
    <app-form-row :label="$t('view.tag.name')">
      <el-input :autofocus="true" v-model="form.name" size="medium"></el-input>
    </app-form-row>
    <app-form-row :label="$t('view.tag.module')">
      <div class="grid grid-cols-3 gap-5">
        <div
          @click="form.module = mod.value"
          class="flex-1 rounded-xl border border-gray-200 p-4 cursor-pointer"
          :class="
            mod.value == form.module
              ? 'ring ring-offset-2 ring-indigo-100 border border-indigo-500'
              : ''
          "
          v-for="mod in modules"
          :key="mod.key"
        >
          <app-icon name="folder" class="text-2xl mb-2"></app-icon>
          <h2 class="font-bold text-sm">
            {{ mod.string }}
          </h2>
        </div>
      </div>
    </app-form-row>
    <app-form-row :label="$t('view.tag.color')">
      <app-form-color-input v-model="form.color" />
    </app-form-row>
    <app-form-row
      :label="$t('view.tag.description')"
      :description="$t('view.tag.description_description')"
    >
      <el-input
        :autosize="{ minRows: 3, maxRows: 10 }"
        :maxlength="
          !currentUser.settings.developer['disable_word_limit'] ? 256 : false
        "
        :show-word-limit="
          !currentUser.settings.developer['disable_word_limit'] ? true : false
        "
        type="textarea"
        v-model="form.description"
      ></el-input>
    </app-form-row>
  </div>
</template>

<script>
import FormComponentMixin from "@/mixins/FormComponent";
import { mapGetters } from "vuex";
import module from "./module";

export default {
  mixins: [FormComponentMixin],
  data() {
    return {
      modules: module.tagModules,
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
};
</script>
