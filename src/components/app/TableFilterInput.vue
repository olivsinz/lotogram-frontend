<template>
  <div>
    <div
      v-if="
        type === 'date' ||
        type === 'daterange' ||
        type === 'year' ||
        type === 'month' ||
        type === 'dates' ||
        type === 'datetime' ||
        type === 'week' ||
        type === 'datetimerange' ||
        type === 'monthrange'
      ">
      <el-date-picker
        :popper-class="datepickerPosition == true ? 'app-date-position' : ''"
        :shortcuts="
          type === 'daterange' || type === 'datetimerange' ? shortcuts : []
        "
        v-model="val"
        :type="type"
        :format="
          type === 'datetime' || type === 'datetimerange'
            ? 'DD MMM YYYY HH:mm:ss'
            : 'DD MMM YYYY'
        "
        :value-format="
          type === 'datetime' || type === 'datetimerange'
            ? 'YYYY-MM-DD HH:mm:ss'
            : 'YYYY-MM-DD'
        "
        size="large"
        :default-time="
          type === 'daterange' || type === 'datetimerange'
            ? [new Date(2000, 1, 1, 0, 0, 0), new Date(2000, 2, 1, 23, 59, 59)]
            : new Date(2000, 1, 1, 0, 0, 0)
        "
        :start-placeholder="$t('component.tablefilter.start_placeholder')"
        :end-placeholder="$t('component.tablefilter.end_placeholder')" />
    </div>
    <div v-else-if="type === 'text' || type === 'email' || type === 'phone'">
      <el-input v-model="val"></el-input>
    </div>
    <div v-else-if="type === 'search_keys'">
      <app-form-row :description="$t('view.product.search_keys_description')">
        <el-input v-model="val"></el-input>
      </app-form-row>
    </div>
    <div v-else-if="type === 'textarea'">
      <el-input type="textarea" v-model="val"></el-input>
    </div>
    <div v-else-if="type === 'select'">
      <el-select size="medium" v-model="val">
        <el-option
          :value="option.value"
          :label="$t(option.name)"
          :key="option.value"
          v-for="option in options">
          {{ $t(option.name) }}
        </el-option>
      </el-select>
    </div>
    <div v-else-if="type === 'selectonly'">
      <el-select size="medium" v-model="val">
        <el-option
          :value="option.value"
          :label="$t(option.name)"
          :key="option.value"
          v-for="option in options">
          {{ $t(option.name) }}
        </el-option>
      </el-select>
    </div>
    <div v-else-if="type === 'user'">
      <app-select
        v-model="val"
        source="users?shortly="
        :label="['name', 'surname']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'brand'">
      <app-select
          v-model="val"
          source="brands?shortly="
          :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'collection'">
      <app-select
          v-model="val"
          source="collections?shortly="
          :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'category'">
      <app-select
          v-model="val"
          :source="'categories?owner=' + query"
          :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'title'">
      <app-select v-model="val" source="titles?shortly=" :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'service'">
      <app-select v-model="val" source="services?shortly=" :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'address'">
      <app-select v-model="val" source="addresses?shortly=" :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'price_range'">
      <app-price-range-input
        :symbol="currentUser.currency.code"
        v-model="val"></app-price-range-input>
    </div>
    <div v-else-if="type === 'city'">
      <app-select
        v-model="val"
        source="addresses/cities?shortly="
        :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'district'">
      <app-select
        v-model="val"
        source="addresses/districts?shortly="
        :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'step'">
      <app-select
        v-model="val"
        source="process-steps?type=order"
        :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'category'">
      <app-select v-model="val" source="categories?shortly=" :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'currency'">
      <app-select
        v-model="val"
        source="cache/currencies?shortly="
        :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'result_code'">
      <app-select
        v-model="val"
        :source="'result-codes?shortly=&' + query"
        :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'bank_account'">
      <app-select
        v-model="val"
        source="bank-accounts?shortly="
        :label="['name']">
        <template v-slot="props">
          {{ props.row.name }}
        </template>
      </app-select>
    </div>
    <div v-else-if="type === 'boolean'">
      <el-switch v-model="val"></el-switch>
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import moment from "moment";
import AppFormRow from "./FormRow.vue";

export default {
  components: {AppFormRow},
  props: {
    type: {
      required: true,
    },
    modelValue: {
      required: false,
      default: null,
    },
    options: {
      required: false,
      default: [],
    },
    query: {
      required: false,
      default: "",
    },
    datepickerPosition: {
      required: false,
      default: false,
    },
  },
  data() {
    return {
      shortcuts: [
        {
          text: this.$t("today"),
          value: () => {
            const start = moment().startOf("day").format("YYYY-MM-DD 00:00:00");
            const end = moment().endOf("day").format("YYYY-MM-DD 23:59:59");
            return [start, end];
          },
        },
        {
          text: this.$t("this_week"),
          value: () => {
            const start = moment()
              .startOf("isoWeek")
              .format("YYYY-MM-DD 00:00:00");
            const end = moment().endOf("isoWeek").format("YYYY-MM-DD 23:59:59");
            return [start, end];
          },
        },
        {
          text: this.$t("this_month"),
          value: () => {
            const start = moment()
              .startOf("month")
              .format("YYYY-MM-DD 00:00:00");
            const end = moment().endOf("month").format("YYYY-MM-DD 23:59:59");
            return [start, end];
          },
        },
        {
          text: this.$t("this_year"),
          value: () => {
            const start = moment()
              .startOf("year")
              .format("YYYY-MM-DD 00:00:00");
            const end = moment().endOf("year").format("YYYY-MM-DD 23:59:59");
            return [start, end];
          },
        },
      ],
    };
  },
  computed: {
    ...mapGetters(["currentUser"]),
    val: {
      set(value) {
        this.$emit("update:modelValue", value);
      },
      get() {
        return this.modelValue;
      },
    },
  },
  methods: {
    // :disabled-date="checkAvaible"
    // checkAvaible(time) {
    //   return time.getTime() > Date.now();
    // },
  },
};
</script>
<style>
.app-date-position {
  position: fixed !important;
  top: 50% !important;
  transform: translateY(-50%);
}
</style>
