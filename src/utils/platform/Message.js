import { ElMessage } from "element-plus";

export default {
  success(message) {
    this.message({
      type: "success",
      message,
    });
  },
  error(message) {
    this.message({
      type: "error",
      message,
    });
  },
  warning(message) {
    this.message({
      type: "warning",
      message,
    });
  },
  info(message) {
    this.message({
      type: "info",
      message,
    });
  },
  message(params) {
    ElMessage.message({
      type: params.type,
      message: params.message,
    });
  },
};
