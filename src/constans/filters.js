import moment from "moment";
const startOfMonth = moment().startOf("month").format("YYYY-MM-DD");
const endOfMonth = moment().endOf("month").format("YYYY-MM-DD");
import API from "@/utils/API";

export const defaultFilter = {
  name: {
    icon: "user",
    name: "name",
    type: "smart",
    valueType: "text",
    value: null,
    options: [],
    sortable: true,
  },
}

export const userFilter = {
  name: {
    icon: "user",
    name: "view.user.name",
    type: "smart",
    valueType: "text",
    value: null,
    options: [],
    sortable: true,
  },
  title_id: {
    icon: "user-cowboy",
    name: "view.user.title",
    type: "advanced",
    valueType: "title",
    value: null,
    options: [],
    sortable: true,
  },
  email: {
    icon: "envelope",
    name: "view.user.email",
    type: "smart",
    valueType: "email",
    value: null,
    options: [],
  },
  phone: {
    icon: "phone",
    name: "view.user.phone",
    type: "smart",
    valueType: "phone",
    value: null,
    options: [],
  },
  // is_active: {
  //   icon: false,
  //   name: "status",
  //   type: "primary",
  //   valueType: "select",
  //   value: true,
  //   options: [
  //     { name: "active", value: true },
  //     { name: "passive", value: false },
  //   ],
  // },
  created_at: {
    icon: "calendar",
    name: "created_at",
    type: "advenced",
    valueType: "datetimerange",
    value: null,
    options: [],
    sortable: true,
  },
  updated_at: {
    icon: "calendar",
    name: "updated_at",
    type: "advenced",
    valueType: "datetimerange",
    value: null,
    options: [],
    sortable: true,
  },
};

export const userModalFilter = {
  name: {
    icon: "user",
    name: "view.user.name",
    type: "smart",
    valueType: "text",
    value: null,
    options: [],
    sortable: true,
  },
  type: {
    icon: false,
    name: "view.user.title",
    type: "advenced",
    valueType: "selectonly",
    value: null,
    options: [
      { name: "Admin", value: "admin" },
      { name: "User", value: "user" },
      { name: "Seller", value: "seller" },
    ],
  },
  email: {
    icon: "envelope",
    name: "view.user.email",
    type: "smart",
    valueType: "email",
    value: null,
    options: [],
  },
  phone: {
    icon: "phone",
    name: "view.user.phone",
    type: "smart",
    valueType: "phone",
    value: null,
    options: [],
  },
};

export const transactionFilter = {
  purpose: {
    icon: "filter",
    name: "purpose",
    type: "primary",
    valueType: "select",
    value: null,
    options: [{ name: "all", value: null }, ...API.getEnums("purpose")],
  },
};

export const tagFilter = {
  name: {
    icon: "tags",
    name: "view.tag.name",
    type: "smart",
    valueType: "text",
    value: null,
    options: [],
    sortable: true,
  },
  module: {
    icon: "filter",
    name: "view.tag.module",
    type: "primary",
    valueType: "select",
    value: null,
    options: [{ name: "all", value: null }, ...API.getEnums("tag_module")],
  },
  created_at: {
    icon: "calendar",
    name: "created_at",
    type: "advenced",
    valueType: "datetimerange",
    value: null,
    options: [],
    sortable: true,
  },
  updated_at: {
    icon: "calendar",
    name: "updated_at",
    type: "advenced",
    valueType: "datetimerange",
    value: null,
    options: [],
    sortable: true,
  },
};

export const roleFilter = {
  name: {
    icon: "users",
    name: "view.role.name",
    type: "smart",
    valueType: "text",
    value: null,
    options: [],
    sortable: true,
  },
  created_at: {
    icon: "calendar",
    name: "created_at",
    type: "advenced",
    valueType: "datetimerange",
    value: null,
    options: [],
    sortable: true,
  },
  updated_at: {
    icon: "calendar",
    name: "updated_at",
    type: "advenced",
    valueType: "datetimerange",
    value: null,
    options: [],
    sortable: true,
  },
};

export const historyFilterDefaults = {
  action: {
    icon: false,
    name: "view.history.action",
    type: "primary",
    valueType: "selectonly",
    value: null,
    options: [{ name: "all", value: null }, ...API.getEnums("history_action")],
    sortable: true,
  },
  created_at: {
    icon: "calendar",
    name: "created_at",
    type: "advenced",
    valueType: "datetimerange",
    value: null,
    options: [],
    sortable: true,
  },
  updated_at: {
    icon: "calendar",
    name: "updated_at",
    type: "advenced",
    valueType: "datetimerange",
    value: null,
    options: [],
  },
}

export const historyFilter = {
  user_id: {
    icon: "user",
    name: "user",
    type: "primary",
    valueType: "user",
    value: null,
    options: [],
  },
  ...historyFilterDefaults,
};

export const userActionFilter = {
  ...historyFilterDefaults,
};