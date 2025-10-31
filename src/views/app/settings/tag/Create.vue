<template>
  <app-module>
    <app-module-header>
      <template #action>
        <app-button
          prefix-icon="arrow-left"
          @click="$router.back()"
          color="default"
          class="mr-1"
        >
          {{ $t("back") }}
        </app-button>
        <app-button
          :loading="loading"
          @click="save"
          color="primary"
          suffix-icon="arrow-right"
        >
          {{ $t("save") }}
        </app-button>
      </template>
    </app-module-header>
    <app-module-body :centered="true">
      <template #header>
        <app-information class="mb-6" v-model="errors"></app-information>
      </template>
      <app-module-main>
        <app-card :title="$t('view.tag.primary_card_title')">
          <Form v-model="form" :step="1"></Form>
        </app-card>
      </app-module-main>
    </app-module-body>
  </app-module>
</template>
<script>
import API from "../../../../utils/API";
import Form from "./Form.vue";
import module from "./module";

export default {
  components: {
    Form,
  },
  data() {
    return {
      errors: [],
      loading: false,
      form: {
        ...module.form,
      },
    };
  },
  beforeRouteEnter(to, from, next) {
    if (to.params.id) {
      API.get("tags/" + to.params.id, {}, (response) => {
        next((wm) => {
          wm.form = response.data.data;
        });
      });
    } else {
      next();
    }
  },
  created() {},
  methods: {
    save() {
      if (this.$route.params.id) {
        this.update();
      } else {
        this.store();
      }
    },
    store() {
      this.loading = true;
      this.$api.post(
        "tags",
        this.form,
        (response) => {
          this.$router.push("/settings/tag/" + response.data.data.id);
          this.errors = [];
          this.loading = false;
        },
        (code, errors) => {
          this.errors = errors;
          this.loading = false;
        }
      );
    },
    update() {
      this.loading = true;
      this.$api.put(
        "tags/" + this.form.id,
        this.form,
        (response) => {
          this.$router.push("/settings/tag/" + response.data.data.id);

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
