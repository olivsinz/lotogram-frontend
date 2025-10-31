import API from "@/utils/API";

export default {
  form: {
    name: "",
    description: "",
    color: "",
    is_active: true,
    module: null,
  },
  tagModules: API.getEnums('tag_module'),
}