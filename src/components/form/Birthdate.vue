<template>
  <div>
    <div class="flex space-x-2">
      <!-- Gün Seçimi -->
      <el-select v-model="selectedDay" placeholder="Gün" class="w-1/3">
        <el-option v-for="day in days" :key="day" :label="day" :value="day"></el-option>
      </el-select>

      <!-- Ay Seçimi -->
      <el-select v-model="selectedMonth" placeholder="Ay" class="w-1/3">
        <el-option v-for="month in months" :key="month.value" :label="month.name" :value="month.value"></el-option>
      </el-select>

      <!-- Yıl Seçimi -->
      <el-select v-model="selectedYear" placeholder="Yıl" class="w-1/3">
        <el-option v-for="year in years" :key="year" :label="year" :value="year"></el-option>
      </el-select>
    </div>
  </div>
</template>

<script>
import moment from 'moment';

export default {
  props: {
    format: {
      type: String,
      default: 'YYYY-MM-DD'
    },
    modelValue: {
      type: String, // veya uygun bir tür olarak belirttiğiniz formata göre
      default: ''
    }
  },
  data() {
    return {
      days: Array.from({ length: 31 }, (_, i) => i + 1),
      months: moment.months().map((month, index) => ({ name: month, value: index + 1 })),
      years: Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i),
      selectedDay: '',
      selectedMonth: '',
      selectedYear: ''
    };
  },
  computed: {
    value: {
      get() {
        const date = moment(`${this.selectedYear}-${this.selectedMonth}-${this.selectedDay}`, 'YYYY-MM-DD');
        return date.isValid() ? date.format(this.format) : null;
      },
      set(value) {
        const date = moment(value, this.format);
        if (date.isValid()) {
          this.selectedDay = date.format('D');
          this.selectedMonth = date.format('M');
          this.selectedYear = date.format('YYYY');
        }
      }
    }
  },
  watch: {
    modelValue(newValue) {
      this.value = newValue;
    }
  },
  methods: {
    emitInput() {
      this.$emit('update:modelValue', this.value);
    }
  },
  watch: {
    value() {
      this.emitInput();
    },
    selectedDay() {
      this.emitInput();
    },
    selectedMonth() {
      this.emitInput();
    },
    selectedYear() {
      this.emitInput();
    }
  }
};
</script>

<style scoped>
/* Tailwind CSS still can be used for styling */
</style>
