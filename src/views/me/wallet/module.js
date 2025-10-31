import API from "@/utils/API";

export default {
    form: {
        amount: null,
        method: null
    },
    //transactionPurposes: API.getEnums('transaction_purpose'),
    transactionPurposeIcons: { deposit: "arrow-down-to-bracket", withdraw: "arrow-up-from-bracket" },
    transactionStatusColors: { confirmed: "success", canceled: "danger" },
    transferForm: {
        amount: null,
        method: null
    },
}