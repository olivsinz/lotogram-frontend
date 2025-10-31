<template>
  <div>
    <div>
      <el-collapse v-model="active" accordion>
        <el-collapse-item :name="name">
          <template #title>
            <slot name="header"></slot>
          </template>
          <div>
            <slot></slot>
          </div>
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    name: {
      default: 1,
    },
    isOpen: {
      default: false,
    },
  },
  data() {
    return {
      active: null,
    };
  },
  created() {
    if (this.isOpen) this.active = 1;
  },
};
</script>
<style>
.el-collapse-item__arrow {
  /*padding-right: 20px;*/
}
.el-collapse-item__header {
  height: auto;
  line-height: normal;
  background: transparent;
  border-bottom: 0;
}
.el-collapse {
  border-bottom: 0 !important;
  border-top: 0 !important;
  border-radius: 5px;
}
.el-collapse-item {
  border: 2px solid transparent !important;
}
.el-collapse-item__content {
  padding-top: 20px;
  padding-bottom: 0;
  background: transparent !important;
  border-bottom: 0 !important;
}
.el-collapse-item__wrap {
  background: transparent;
  border-bottom: 0 !important;
}
.card {
  overflow: hidden;
}
.card .el-icon-arrow-right {
  margin-right: 1.5rem;
}
</style>
