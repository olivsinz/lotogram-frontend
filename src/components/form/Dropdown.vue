<template>
  <div ref="myref" class="sm:relative" v-if="$api.has(name + '.store')">
    <div class="flex rounded-lg shadow-sm text-sm font-medium">
      <div
        v-if="$api.has(name + '.store')"
        @click="$router.push('/admin/settings/' + name + '/create')"
        class="text-xs flex justify-center items-center px-4 h-10 bg-indigo-600 text-gray-50 hover:bg-indigo-700 cursor-pointer"
        :class="
          $api.has(name + '.update') || deleteButton
            ? 'rounded-l-lg'
            : 'rounded-lg'
        ">
        <app-icon name="add" class="mr-2"></app-icon>
        {{ $t("modules." + name + ".store") }}
      </div>
      <div
        @click="buttonVisible = !buttonVisible"
        class="text-xs border-l border-white text-white dark:text-black rounded-r-lg p-2 bg-indigo-600 hover:bg-indigo-700 cursor-pointer flex justify-center items-center"
        v-if="$api.has(name + '.update') || deleteButton">
        <app-icon
          :name="buttonVisible == false ? 'angle-down' : 'angle-up'"></app-icon>
      </div>
    </div>
    <div
      class="bg-white dark:bg-dark-800 w-full flex flex-col shadow-md rounded-md absolute right-0 mt-1 font-medium"
      v-if="buttonVisible">
      <div
        v-if="$api.has(name + '.update')"
        @click="$router.push($route.path + '/edit')"
        class="p-1 text-sm cursor-pointer">
        <span
          class="hover:bg-gray-50 dark:hover:bg-dark-900 w-full block p-2 rounded-md text-xs">
          <app-icon name="pen-to-square" class="mr-1"></app-icon>
          {{ $t("edit") }}
        </span>
      </div>
      <div
        @click="[(removeConfirmVisible = true), (visible = false)]"
        class="p-1 text-sm cursor-pointer"
        v-if="deleteButton">
        <span
          class="hover:bg-gray-50 dark:hover:bg-dark-900 w-full block p-2 rounded-md text-xs">
          <app-icon name="trash" class="mr-1"></app-icon>
          {{ $t("delete") }}
        </span>
      </div>
    </div>
  </div>
  <div v-else>
    <app-button
      v-if="$api.has(name + '.update')"
      prefix-icon="edit"
      color="default"
      class="mr-4"
      @click="$router.push($route.path + '/edit')">
      {{ $t("edit") }}
    </app-button>
    <app-button
      v-if="deleteButton"
      prefix-icon="trash"
      color="danger"
      @click="[(removeConfirmVisible = true), (visible = false)]">
      {{ $t("delete") }}
    </app-button>
  </div>

  <Confirm
    v-model="removeConfirmVisible"
    :title="$t('view.service.confirm_detail_delete_title')"
    icon="trash"
    :confirmButtonText="$t('view.service.confirm_detail_delete_button_text')"
    confirmButtonIcon="trash"
    @confirm="remove()"></Confirm>
</template>

<script>
import Confirm from "@/components/app/Confirm.vue";

export default {
  props: {
    formId: "",
    name: "",
  },
  components: {
    Confirm,
  },
  data() {
    return {
      buttonVisible: false,
      removeConfirmVisible: false,
      form: {},
      deleteButton: true,
    };
  },
  created() {
    console.log(this.$route);
  },
  mounted() {
    let self = this;
    document.addEventListener("click", (e) => {
      if (
        self.$refs.myref !== undefined &&
        self.$refs.myref.contains(e.target) === false
      ) {
        self.buttonVisible = false;
      }
    });
  },
  methods: {
    remove() {
      this.$api.delete(
        this.name + "s/" + this.formId.id,
        //$route.params.id
        {},
        (response) => {
          this.$message.success(this.$t("deleted"));
          this.$router.push("../" + this.name);
          this.errors = [];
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
