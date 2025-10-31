export default {
  data() {
    return {
      errors: [],
      loading: false,
      form: {},
      endpoint: "",
      path: "",
    };
  },
  beforeRouteEnter(to, from, next) {
    if (to.params.id) {
      API.get(endpoint + "/" + to.params.id, {}, (response) => {
        next((wm) => {
          wm.form = response.data.data;
        });
      });
    } else {
      next();
    }
  },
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
        endpoint,
        this.form,
        (response) => {
          this.$router.push("/" + this.path + "/" + response.data.data.id);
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
        endpoint + this.form.id,
        this.form,
        (response) => {
          this.$router.push("/" + this.path + "/" + response.data.data.id);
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
