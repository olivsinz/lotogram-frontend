<template>
  <Component
    :is="modeComponent"
    :size="size"
    :container="true"
    v-model="visible"
    size="medium">
    <template #header>
      <div :class="{ 'p-5': mode == 'modal' }">
        <app-title :icon="modules[module + '.index']?.icon">
          {{
            $t("modules." + module + "." + (template.id ? "update" : "store"))
          }}
        </app-title>
      </div>
    </template>
    <div :class="{ 'p-5': mode == 'modal' }">
      <Component
        :hiddens="formHiddens"
        :is="formComponent"
        :templatable="templatable"
        :step="steps"
        v-model="template"></Component>
    </div>
    <template #footer>
      <div :class="{ 'p-5': mode == 'modal' }">
        <app-information class="mb-4" v-model="errors"></app-information>
        <div class="flex gap-3">
          <app-button
            :rounded="true"
            size="lg"
            :fulled="true"
            @click="hide"
            v-if="steps == 1"
            class="mr-3"
            color="default">
            {{ $t("cancel") }}
          </app-button>
          <app-button
            :rounded="true"
            size="lg"
            :fulled="true"
            @click="back()"
            v-if="formSteps == 2 && steps == 2"
            class="mr-3"
            color="default">
            <app-icon name="arrow-left pr-2"></app-icon>
            {{ $t("previous") }}
          </app-button>
          <app-button
            :rounded="true"
            :loading="loading"
            size="lg"
            :fulled="true"
            v-if="formSteps == 1 || steps == 2"
            @click="template.id ? edit() : add()">
            {{ $t("save") }}
          </app-button>
          <app-button
            :rounded="true"
            :loading="loading"
            size="lg"
            :fulled="true"
            v-if="formSteps == 2 && steps == 1"
            @click="next()">
            {{ $t("next") }}
            <app-icon name="arrow-right pl-2"></app-icon>
          </app-button>
        </div>
      </div>
    </template>
  </Component>
</template>
<script>
import Fuller from "@/components/app/Fuller";
import Modal from "@/components/app/Modal";
import { mapGetters } from "vuex";
import { modules } from "@/constans/config";
import { serialize } from "object-to-formdata";

export default {
  props: {
    formHiddens: {
      reqired: false,
      default: [],
    },
    templatable: {
      required: false,
      default: false,
    },
    formSteps: {
      required: false,
      default: 1,
    },
    size: {
      default: "medium",
    },
    mode: {
      default: "fuller",
    },
    module: {
      required: true,
    },
    modelValue: {
      type: Boolean,
      default: false,
    },
    form: {
      type: Object,
      default: () => ({}),
    },
    formTemplate: {
      type: Object,
      default: () => ({}),
    },
    formComponent: {
      required: true,
    },
    multipart: {
      required: false,
      default: false,
    },
    endpoint: {
      required: true,
    },
  },
  data() {
    return {
      loading: false,
      errors: [],
      template: {
        type: null,
      },
      modules,
      steps: 1,
    };
  },
  created() {
    this.template = this.formTemplate;
  },
  computed: {
    ...mapGetters(["currentUser"]),
    visible: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit("update:modelValue", value);
      },
    },
    modeComponent() {
      let modes = {
        fuller: Fuller,
        modal: Modal,
      };
      return modes[this.mode];
    },
  },
  watch: {
    visible(value) {
      if (value) {
        this.template = { ...this.form };
      }
    },
  },
  methods: {
    next() {
      if (this.steps > 2) {
        this.steps = 2;
      } else {
        this.steps++;
      }
    },
    back() {
      if (this.steps < 1) {
        this.steps = 1;
      } else {
        this.steps--;
      }
    },
    show() {
      this.template = { ...this.form };
      this.visible = true;
    },
    hide() {
      this.visible = false;
    },
    add() {
      this.loading = true;
      this.template.type = this.template.all
        ? (this.template.type = "all")
        : this.template.type;
      this.$api[this.multipart ? "multipart" : "post"](
        this.endpoint,
        this.template,
        (response) => {
          this.hide();
          this.template = { ...this.formTemplate };
          this.$emit("add", response.data.data);
          this.errors = [];
          this.loading = false;
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
        }
      );
    },
    edit() {
      this.loading = true;
      this.$api.create({
        customUrl: false,
        type: this.multipart ? "post" : "put",
        url: this.endpoint + "/" + this.template.id,
        data: this.multipart ? serialize(this.template) : this.template,
        callback: (response) => {
          this.hide();
          this.$emit("update", response.data.data);
          this.template = { ...this.formTemplate };
          this.errors = [];
          this.loading = false;
        },
        callbackErrors: (code, errors) => {
          this.errors = errors;
          this.loading = false;
        },
        multipart: this.multipart,
      });
    },
  },
};
</script>
