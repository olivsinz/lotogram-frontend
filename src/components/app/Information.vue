<template>
  <div
    ref="information-body"
    v-if="
      informations &&
      ((typeof informations === 'object' &&
        Object.keys(informations).length > 0) ||
        (Array.isArray(informations) && informations.length > 0))
    "
  >
    <div class="bg-red-950 py-4 sm:px-5 px-2 relative">
      <div class="flex items-center space-x-3">
        <div class="flex-shrink-0 sm:pr-2 w-auto">
          <app-icon
            name="hexagon-exclamation"
            class="text-3xl text-red-400"
            type="duotone"
          ></app-icon>
        </div>
        <div class="flex-1">
          <h3 class="text-xs ml-2 uppercase text-red-200">
            {{ $t("component.information.title") }}
          </h3>
          <div class="mt-2 text-sm text-red-200">
            <template v-if="Array.isArray(informations)">
              <ul
                role="list"
                class="list-disc pl-5 space-y-1"
                v-for="(item, index) in informations"
                :key="index"
              >
                <li>{{ item.message }}</li>
              </ul>
            </template>
            <template v-else-if="typeof informations === 'object'">
              <p>
                {{ informations.message }}
              </p>
            </template>
          </div>
        </div>
        <div class="w-auto">
          <div
            class="w-8 h-8 bg-red-900 rounded-full flex items-center cursor-pointer justify-center hover:bg-red-800 hover:shadow-md"
            @click="clearErrors()"
          >
            <app-icon name="times" class="text-red-300"></app-icon>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import Emitter from "@/utils/Emitter";

export default {
  props: {
    modelValue: {
      required: true,
    },
    type: {
      required: false,
      default: "card",
    },
  },
  data() {
    return {};
  },
  created() {
    Emitter.on("twoFactorActivated", this.clearGuardedEndpointErrors);
  },
  watch: {
    informations(val) {
      if (
        val &&
        Object.keys(val).length > 0 &&
        val[0].key != "guarded_endpoint"
      ) {
        this.scrollToErrors();
      }
    },
  },
  methods: {
    clearGuardedEndpointErrors() {
      if (this.errors.length > 0 && this.errors[0].key == "guarded_endpoint") {
        this.clearErrors();
      }
    },
    clearErrors() {
      this.$emit("close");
      this.informations = [];
    },
    openPreferences() {
      Emitter.emit("openPreferences", { activeMenu: "account" });
    },
    scrollToErrors() {
      this.$nextTick(() => {
        if (this.$refs["information-body"]) {
          window.scrollTo({
            behavior: "smooth",
            top:
              this.$refs["information-body"].getBoundingClientRect().top -
              document.body.getBoundingClientRect().top -
              200,
          });
        }
      });
    },
  },
  computed: {
    ...mapGetters(["currentUser"]),
    informations: {
      set() {
        this.$emit("update:modelValue", []);
      },
      get() {
        return this.modelValue;
      },
    },
  },
};
</script>
