<script setup>

const props = defineProps({
	picture: {
		type: String,
		required: true
	},
	size: {
		type: Number,
		default: 80,
	},
	alt: {
		type: String,
		default: 'Contact Picture'
	}
})

</script>

<template>
	<img class="contact-avatar" :src="props.picture" :alt="props.alt" :width="props.size" :height="props.size" />
</template>

<style scoped>
img {
	border-radius: 50%;
	object-fit: cover;
	border: 2px solid #42b983;
}
</style>