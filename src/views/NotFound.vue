<script setup>

</script>

<template>
	<div class="wrapper">
		<h2>404 - Page Not Found</h2>
		<router-link to="/">Go to Home</router-link>
	</div>
</template>

<style scoped>
.wrapper {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	height: 100%;
}

h2 {
	color: #c53434;
	margin-bottom: 0;
}

a {
	color: #919191;
	font-size: 1.2rem;
	text-decoration: none;
}

a:hover {
	text-decoration: underline;
}
</style>