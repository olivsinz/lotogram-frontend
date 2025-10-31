<template></template>
<script>
export default {
	data() {
		return {};
	},
	mounted() {
		setTimeout(() => {
			if (this.$route.query.ref) this.$router.push(this.$route.query.ref);
			else this.$router.go(-1);
		}, 1);
	},
};
</script>
