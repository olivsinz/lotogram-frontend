import API from "@/utils/API";

export default {
  form: {
    first_name: "",
    last_name: "",
    username: "",
    language: API.getEnums('user_language')[0].value,
    email: "",
    title: null,
    team: null,
    methods: [],
    sites: [],
    password: "",
    password_confirmation: "",
    title: null,
    user_group: null,
    logginable_ip_address: "",
    password_change_required: false,
  },
}