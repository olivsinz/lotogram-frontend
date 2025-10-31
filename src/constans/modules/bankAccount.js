export default {
  name: {
    type: "string",
    name: "view.hisyory.action",
    icon: false,
    value: "",
    filterable: {
      type: "primary",
      valueType: "select",
      value: null,
      options: [
        { name: "view.history.action_store", value: "store" },
        { name: "view.history.action_update", value: "update" },
        { name: "view.history.action_destroy", value: "destroy" },
        { name: "all", value: null },
      ],
    },
    sortable: false,
  },
};
