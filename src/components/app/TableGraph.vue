<template>
  <div
    :class="compact ? 'pt-4' : 'rounded-2xl mt-2 mb-4 bg-gray-100 p-4'"
    class="">
    <div
      v-if="total"
      class="flex gap-5 mb-3 app-graph-width overflow-x-auto"
      :class="compact ? '' : 'px-3'">
      <div
        v-for="item in totals"
        class="flex justify-start sm:justify-center flex-1 gap-4">
        <div class="min-w-max lg:min-w-min">
          <h2 class="font-bold flex gap-2">
            {{ total[item] }}
          </h2>
          <small class="text-gray-500 dark:text-dark-400 line-clamp-1"
            ><app-badge type="text" :label="$t(item)"></app-badge
          ></small>
        </div>
      </div>
    </div>
    <apexchart
      v-if="chart"
      :type="type"
      height="300"
      :id="graphRef"
      :ref="graphRef"
      :key="graphRef"
      :options="{ ...chart.chartOptions }"
      :series="[...chart.series]"></apexchart>
    <div v-else class="h-[300px] flex items-center justify-center">
      <div>
        <app-skeleton></app-skeleton>
      </div>
    </div>
  </div>
</template>
<script>
import get from "lodash/get";

const charts = {
  bar: {
    series: [],
    chartOptions: {
      chart: {
        type: "bar",
        height: 300,
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "40%",
          endingShape: "rounded",
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "smooth",
        show: true,
        width: 0,
      },
      xaxis: {
        categories: [],
      },
      yaxis: {},
      fill: {
        type: "gradient",
        gradient: {
          shade: "light",
          type: "vertical",
          shadeIntensity: 0,
          gradientToColors: undefined,
          inverseColors: false,
          opacityFrom: 0.9,
          opacityTo: 0.5,
          stops: [60, 100],
          colorStops: [],
        },
      },
      tooltip: {},
    },
  },
  area: {
    series: [],
    chartOptions: {
      chart: {
        height: 300,
        type: "area",
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: "smooth",
        show: true,
        width: 0,
      },
      xaxis: {
        // type: "datetime",
        categories: [],
      },
      fill: {
        type: "gradient",
        gradient: {
          shade: "light",
          type: "vertical",
          shadeIntensity: 0,
          gradientToColors: undefined,
          inverseColors: false,
          opacityFrom: 0.8,
          opacityTo: 0.3,
          stops: [60, 100],
          colorStops: [],
        },
      },
      tooltip: {
        // x: {
        //   format: "dd/MM/yy HH:mm",
        // },
      },
    },
  },
};

export default {
  props: {
    compact: { required: false, default: false },
    items: {
      type: Array,
      required: true,
      default: [],
    },
    type: {
      required: true,
      default: "area",
    },
    total: {
      required: true,
      default: null,
    },
    totals: {
      required: true,
      default: [],
    },
    options: {
      type: Object,
      required: true,
      default: () => ({}),
    },
  },
  data() {
    return {
      graphRef: "graph-" + Math.floor(Math.random() * 1000000 + 1),
      chart: null,
    };
  },
  created() {
    this.setChart();
  },
  methods: {
    getSeries() {
      let series = [];
      this.options.fields.forEach((field) => {
        let data = this.items.map((item) => item[field.value]);
        series.push({
          name: field.name ? get(item, field.name) : this.$t(field.value),
          data: data,
        });
      });
      return series;
    },
    getCategories() {
      return this.items.map((item) => {
        return item[this.options.category]
          ? item[this.options.category]
          : this.$t("undefined");
      });
    },
    setChart() {
      this.chart = { ...charts[this.type] };
      this.chart.series = this.getSeries();
      this.chart.chartOptions.xaxis.categories = this.getCategories();
    },
  },
  watch: {
    items() {
      this.chart = null;
      this.setChart();
    },
  },
};
</script>
<style>
.app-graph-width {
  width: calc(100vw - 60px);
}
@media only screen and (min-width: 768px) {
  .app-graph-width {
    width: calc(100vw - 160px);
  }
}
@media only screen and (min-width: 1024px) {
  .app-graph-width {
    width: auto;
  }
}
</style>
