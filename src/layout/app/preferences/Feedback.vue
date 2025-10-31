<template>
  <div v-if="feedback" class="md:px-6">
    <!-- <app-button @click="capture">Screenshot</app-button>
    <template v-if="screenshot">
      <canvas ref="screenshot"></canvas>
    </template> -->
    <app-information class="mb-6" v-model="sendErrors"></app-information>
    <app-form-row :label="$t('layout.feedback.subject')">
      <el-radio-group
        v-model="feedback.type"
        size="medium"
        class="!flex !flex-col sm:!flex-row lg:!flex-col xl:!flex-row !space-y-3 sm:!space-y-0">
        <el-radio value="Idea" label="Idea" border>{{
          $t("layout.feedback.idea")
        }}</el-radio>
        <el-radio value="Bug" label="Bug" border>{{
          $t("layout.feedback.bug")
        }}</el-radio>
        <el-radio value="Other" label="Other" border>{{
          $t("layout.feedback.other")
        }}</el-radio>
      </el-radio-group>
    </app-form-row>
    <app-form-row
      :label="$t('layout.feedback.message')"
      :description="$t('layout.feedback.message_description')">
      <el-input 
      type="textarea" 
      v-model="feedback.comment" 
      :rows="6"
      :maxlength="!currentUser.settings.developer['disable_word_limit'] ? 500 : false"
      :show-word-limit="
        !currentUser.settings.developer['disable_word_limit']
          ? true
          : false
      "
      ></el-input>
    </app-form-row>
    <app-form-row
      :label="$t('view.ticket.files')"
      :description="$t('view.feedback.files_description')">
      <app-file
        ref="files"
        :multiple="false"
        v-model="feedback.file"></app-file>
    </app-form-row>
    <div class="text-right mb-5">
      <app-button
        :loading="sendLoading"
        color="primary"
        @click="saveFeedback"
        >{{ $t("send") }}</app-button
      >
    </div>
  </div>
</template>
<script>
import PreferencesComponent from "./../../../mixins/PreferencesComponent";
import html2canvas from "html2canvas";
const feedbackForm = { comment: "", file: null, type: "Idea" };
export default {
  data() {
    return {
      feedback: { ...feedbackForm },
      screenshot: null,
      file: null,
      sendLoading: false,
    };
  },
  methods: {
    capture() {
      let self = this;
      html2canvas(document.body).then(function (canvas) {
        let img = canvas.toDataURL("image/png");
        window.open(img);
      });
    },
    saveFeedback() {
      this.sendLoading = true;
      let color = null;
      let comment = this.feedback.comment;

      if (this.feedback.type === "Bug") {
        color = "danger";
        comment = window.localStorage.getItem("consoleErrors")
          ? comment +
            "----" +
            JSON.stringify(window.localStorage.getItem("consoleErrors"))
          : comment;
      } else if (this.feedback.type === "Idea") {
        color = "#007AFF";
      } else if (this.feedback.type === "Other") {
        color = "#444444";
      }

      this.$api.multipart(
        "post",
        "feedback",
        {
          comment: comment,
          type: this.feedback.type,
          color: color,
          file: this.feedback.file,
        },
        (repsonse) => {
          this.sendLoading = false;
          this.feedback = null;
          this.feedback = { ...feedbackForm };
          this.$refs.files.clearFiles();
          this.$message.success(this.$t("layout.feedback.message_notice"));
          this.sendErrors = [];
        },
        (code, errors) => {
          this.sendErrors = errors;
          this.sendLoading = false;
        }
      );
    },
  },
  mixins: [PreferencesComponent],
};
</script>

<style scoped>
@media only screen and (max-width: 640px) {
  .el-radio {
    @apply m-0 w-full;
  }
}

@media only screen and (max-width: 1280px) {
  .el-radio-group {
    @apply flex-row gap-2;
  }
  .el-radio.is-bordered + .el-radio.is-bordered {
    @apply m-0;
  }
  .el-radio {
    @apply m-0;
  }
}

@media only screen and (max-width: 1280px) and (min-width: 1024px) {
  .el-radio {
    @apply w-full !important;
  }
}
</style>
