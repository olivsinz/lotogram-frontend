<template>
  <div class="inline-block cursor-pointer" @click="go(to)">
    <el-popover
      trigger="hover"
      placement="bottom"
      :width="sizes[size]"
      @show="show"
      @hide="hide"
      :show-after="1000"
      :offset="-5">
      <template #reference>
        <slot name="reference"></slot>
      </template>
      <div
        class="p-4"
        :class="[
          loading ? 'max-h-20 overflow-hidden' : 'max-h-96',
          'transition-all duration-500',
        ]">
        <div v-if="loading" class="px-6">
          <el-skeleton :rows="2"></el-skeleton>
        </div>
        <div v-else>
          <slot :row="item"></slot>
        </div>
      </div>
    </el-popover>
  </div>
</template>
<script>
export default {
  props: {
    url: {
      required: true,
      default: "",
    },
    queryParams: {
      required: false,
      default: {},
    },
    to: {
      required: false,
      default: false,
    },
    size: {
      required: false,
      default: "large",
    },
  },
  data() {
    return {
      sizes: {
        large: 480,
        small: 300,
      },
      visible: false,
      item: [],
      errors: [],
      loading: false,
      timeout: null,
    };
  },
  methods: {
    show() {
      this.getItem();
    },
    hide() {},
    go() {
      this.$router.push(this.to);
    },
    getItem() {
      this.loading = true;
      this.$api.get(
        this.url,
        this.queryParams,
        (response) => {
          this.item = response.data.data;
          this.loading = false;
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
        }
      );
    },
  },
};
</script>
