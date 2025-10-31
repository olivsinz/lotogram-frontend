<template>
  <app-module>
    <app-module-header>
      <template #action>
        <app-button
          prefix-icon="arrow-left"
          @click="$router.back()"
          color="default"
          class="mr-1">
          {{ $t("back") }}
        </app-button>
        <app-button
          @click="save"
          color="primary"
          suffix-icon="arrow-right"
          :loading="loading">
          {{ $t("save") }}
        </app-button>
      </template>
    </app-module-header>
    <app-module-body>
      <template #header>
        <app-information class="mb-6" v-model="errors"></app-information>
      </template>
      <app-module-main>
        <app-card :title="$t('view.user.user_detail')">
          <Form v-model="form" :step="1"></Form>
        </app-card>
      </app-module-main>
      <app-module-sidebar>
        <app-card :title="$t('view.user.session')">
          <Form v-model="form" :step="2"></Form>
        </app-card>
      </app-module-sidebar>
    </app-module-body>
  </app-module>
</template>
<style></style>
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
      cache: {},
      form: { ...module.form },
    };
  },
  beforeRouteEnter(to, from, next) {
    if (to.params.id) {
      API.get("users/" + to.params.id, {}, (response) => {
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
        "users",
        this.form,
        (response) => {
          this.$router.push("/settings/user/" + response.data.data.id);
          this.errors = [];
          this.loading = false;
        },
        (code, err) => {
          this.errors = err;

          this.loading = false;
        }
      );
    },
    update() {
      let cache = this.form;
      this.loading = true;
      this.$api.put(
        "users/" + this.form.id,
        cache,
        (response) => {
          this.$router.push("/settings/user/" + response.data.data.id);
          this.errors = [];
          this.loading = false;
        },
        (code, err) => {
          this.errors = err;
          this.loading = false;
        }
      );
    },
  },
};
</script>
