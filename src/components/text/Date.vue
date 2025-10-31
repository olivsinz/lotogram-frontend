<template>
  <el-tooltip
    class="item"
    effect="dark"
    :open-delay="500"
    :show-after="500"
    :content="tooltipText"
    placement="bottom"
  >
    <span class="app-text-date" style="cursor: default">{{ innerText }}</span>
  </el-tooltip>
</template>

<script>
import moment from "moment";
import { mapGetters } from "vuex";
import { language } from "@/constans/config";

export default {
  props: {
    text: {
      require: false,
    },
    isShort: {
      require: false,
      default: false,
    },
    type: {
      required: false,
      default: "default",
    },
    format: {
      required: false,
      default: null,
    },
  },
  data() {
    return {
      formats: {
        date: "DD MMMM YYYY",
        datetime: "DD MMMM YYYY HH:mm",
        time: "HH:mm:ss",
      },
    };
  },
  created() {
    if (language !== "en") {
      require("moment/locale/" + language);
    }
    moment.locale(language);
  },
  computed: {
    ...mapGetters(["currentUser"]),
    tooltipText() {
      return this.text
        ? this.$t("component.text_date." + this.type, {
            date: moment(this.text).format("DD MMMM YYYY HH:mm"),
          })
        : this.$t("unknown_time", { date: this.$t("unknown_time") });
    },
    innerText() {
      if (!this.text) return this.$t("unknown_time");
      else if (this.format) {
        return moment(this.text).format(this.formats[this.format]);
      } else {
        const diff = moment().diff(moment(this.text), "days");
        if (diff === 0) {
          // Aynı gün
          return moment(this.text).fromNow();
        } else if (diff === 1) {
          // Dün
          return this.$t("yesterday_at", {
            time: moment(this.text).format("HH:mm"),
          });
        } else if (diff === -1) {
          // Yarın
          return this.$t("tomorrow_at", {
            time: moment(this.text).format("HH:mm"),
          });
        } else {
          // Diğer günler
          return moment(this.text).fromNow();
        }
      }
    },
  },
};
</script>
