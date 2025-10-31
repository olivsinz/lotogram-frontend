<template>
	<Modal v-model="visible">
		<template #header>
			<app-title :description="$t('view.history.compare_title')">{{
				$t("view.history.compare_title")
			}}</app-title>
		</template>
		<div class="flex">
			<div class="json-container w-1/2 p-4">
				<pre>{{ json1 }}</pre>
			</div>
			<div class="json-container w-1/2 p-4">
				<pre>{{ json2 }}</pre>
			</div>
		</div>
		<div class="diff-container mt-4 p-4">
			<div v-for="(value, key) in differences" :key="key">
				<p>
					<strong>{{ key }}:</strong>
				</p>
				<p class="old-value" v-if="value.old !== undefined">
					Eski: {{ value.old }}
				</p>
				<p class="new-value">Yeni: {{ value.new }}</p>
			</div>
		</div>
		<template #footer>
			<div class="flex space-x-5">
				<app-button :fulled="true">{{ $t("save") }}</app-button>
			</div>
		</template>
	</Modal>
</template>
<script>
import Modal from "@/components/app/Modal";

export default {
	components: {
		Modal,
	},
	data() {
		return {
			visible: true,
			json1: {
				test: "asd",
			},
			json2: {
				test: "Hoppa",
			},
			differences: {},
		};
	},
	mounted() {
		this.differences = this.compareJsonObjects(this.json1, this.json2);
	},
	methods: {
		compareJsonObjects(json1, json2) {
			let differences = {};
			for (let key in json1) {
				if (json1[key] !== json2[key]) {
					differences[key] = { old: json1[key], new: json2[key] };
				}
			}
			for (let key in json2) {
				if (!json1.hasOwnProperty(key)) {
					differences[key] = { old: undefined, new: json2[key] };
				}
			}
			return differences;
		},
	},
};
</script>
<style>
.json-container {
	border: 1px solid #ddd;
	overflow: auto;
}
.old-value {
	color: red;
}
.new-value {
	color: green;
}
</style>
