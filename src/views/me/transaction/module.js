import API from "@/utils/API";

export default {
    types: [...API.getEnums("transaction_type")],
    status: [...API.getEnums("transaction_status")],
    purposes: [...API.getEnums("transaction_purpose")],
}