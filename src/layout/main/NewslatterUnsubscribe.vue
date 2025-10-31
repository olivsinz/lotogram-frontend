<template>
  <Layout>
    <div class="min-h-full flex">
      <div
        class="flex-1 flex items-center justify-right md:py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
        <div class="mx-auto md:w-96 w-full">
          <div>
            <h2
              class="text-3xl mb-10 font-extrabold text-gray-900 dark:text-dark-50">
              {{ $t("newslatter_unsubscribe") }}
            </h2>
          </div>
          <div>
            <app-information class="mt-6" v-model="errors"></app-information>
          </div>
          <div class="mt-8" @keyup.enter="recaptcha">
            <app-form-row
              :label="$t('view.newslatter_unsubscribe.email')"
              :description="
                $t('view.newslatter_unsubscribe.email_description')
              ">
              <el-input :disabled="true" v-model="form.email"></el-input>
            </app-form-row>
            <div class="mt-8">
              <app-button
                :rounded="true"
                size="lg"
                :loading="loading"
                :disabled="!form.email"
                :fulled="true"
                @click="unsubscribe()">
                {{ $t("unsubscribe") }}
              </app-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Layout>
</template>
<script>
import { mapActions, mapGetters, mapMutations } from "vuex";
import Layout from "@/layout/main/index.vue";

const form = {
  email: null,
};

export default {
  components: {
    Layout,
  },
  data() {
    return {
      errors: [],
      loading: false,
      form: { ...form },
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
  },
  created() {
    this.form.email = this.$route.params.email;
  },
  methods: {
    ...mapActions(["updateCurrentUser"]),
    ...mapMutations(["setLoading", "setUser"]),
    unsubscribe() {
      this.loading = true;
      this.$api.post(
        "newsletter/" + this.form.email + "/unsubscribe",
        {},
        () => {
          window.location.href = "/";
          this.errors = [];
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
