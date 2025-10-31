export default {
    props: {
        title: { required: false },
        type: { required: false, default: false },
        border: { required: false, default: false },
        removeMargin: { required: false, default: false },
        removePadding: { required: false, default: false },
        removeBodyPadding: { required: false, default: false },
        removeHeaderPadding: { required: false, default: false },
        background: { required: false, default: "white" },
        rounded: { required: false, default: true }
    },
    data() {
        return {
            showDescriptions: false,
            collapse: false,
        };
    },
    created() { },
    methods: {
        handleCommand(command) {
            if (command === "hideDescription") {
                this.showDescriptions = !this.showDescriptions;
            }
        },
    },
};