<template>
  <span
    class="text-sm inline-flex items-center font-normal py-1"
    :class="[
      size == 'mini' && type == 'text' ? 'text-xs' : '',
      size == 'xs' && type == 'label'
        ? 'px-3 py-0.5 text-[12px] rounded-full'
        : '',
      size == 'mini' && type == 'label' ? 'px-3 py-1 text-xs rounded-full' : '',
      size == 'small' && type == 'label'
        ? 'px-3 py-1 text-sm rounded-full'
        : '',
      size == 'medium' && type == 'label'
        ? 'px-3.5 py-1.5 text-sm rounded-full'
        : '',
      size == 'large' && type == 'label'
        ? 'px-4 py-2 text-sm rounded-full'
        : '',
      size == 'xlarge' && type == 'label'
        ? 'px-4.5 py-2.5 text-sm rounded-full'
        : '',
      color == 'default' && type == 'label'
        ? 'text-gray-700 bg-gray-100 dark:bg-dark-700 dark:text-dark-100 rounded-full'
        : '',
      color == 'primary' && type == 'label'
        ? 'bg-' +
          currentUser.settings.theme.color.key +
          '-50 text-' +
          currentUser.settings.theme.color.key +
          '-700 border-' +
          currentUser.settings.theme.color.key +
          '-100 rounded-full'
        : '',
      color == 'success' && type == 'label'
        ? 'text-green-700 bg-green-100  rounded-full'
        : '',
      color == 'danger' && type == 'label'
        ? 'text-red-700 bg-red-100  rounded-full'
        : '',
      color == 'warning' && type == 'label'
        ? 'text-orange-700 bg-orange-100  rounded-full'
        : '',
      color == 'purple' && type == 'label'
        ? 'bg-purple-200 text-purple-800 rounded-full'
        : '',
      color == 'pink' && type == 'label'
        ? 'bg-pink-200 text-pink-800 rounded-full'
        : '',
      color == 'indigo' && type == 'label'
        ? 'bg-indigo-100 text-indigo-800 rounded-full'
        : '',
    ]"
  >
    <span v-if="prefixIcon" :class="showText == true ? 'mr-2' : 'mr-0 sm:mr-2'">
      <app-icon :name="prefixIcon" :type="iconType"></app-icon>
    </span>
    <span>
      <span style="max-width: auto" class="block !line-clamp-1">
        <component
          :is="label ? 'el-tooltip' : 'span'"
          :open-delay="1000"
          :show-after="500"
          class="item"
          effect="dark"
          :content="label || ''"
          placement="bottom"
        >
          <span v-if="$slots.default"><slot></slot></span>
          <span
            v-else-if="label != '' && label != null"
            :class="showText == true ? 'block' : 'hidden sm:block'"
            >{{ label }}</span
          >
          <div v-else>&mdash;</div>
        </component>
      </span>
    </span>
    <span v-if="suffixIcon" class="ml-2">
      <app-icon :name="suffixIcon"></app-icon>
    </span>
  </span>
</template>
<script>
import { mapGetters } from "vuex";
export default {
  props: {
    showText: {
      required: false,
      default: true,
    },
    label: {
      required: false,
      default: "",
    },
    size: {
      required: false,
      default: "small",
    },
    color: {
      required: false,
      default: "primary",
    },
    prefixIcon: {
      required: false,
      default: false,
    },
    suffixIcon: {
      required: false,
      default: false,
    },
    type: {
      required: false,
      default: "label",
    },
    iconType: {
      required: false,
      default: "light",
    },
  },
  data() {
    return {};
  },
  created() {},
  computed: {
    ...mapGetters(["currentUser"]),
  },
};
</script>
