<script setup>
import ConfirmModal from "./components/ConfirmModal.vue"
</script>

<template>
	<header>
		<h2><router-link to="/">Contacts App</router-link></h2>
	</header>

	<main>
		<router-view />
	</main>
	<ConfirmModal />
</template>

<style>
:root {
	--header-h: 60px;
}

header {
	width: 100%;
	position: fixed;
	top: 0;
	left: 0;
	height: var(--header-h);
	display: flex;
	align-items: center;
	background-color: #2c2c2c;
	color: #f0f0f0;
	box-shadow: 0 1px 5px rgba(0, 0, 0, 0.2);
	z-index: 10;
}

header h2 {
	display: flex;
	justify-content: center;
	align-items: center;
	margin: 0;
	flex-shrink: 0;
	padding-left: 20px;
}

header h2 a {
	color: #42b983;
	text-decoration: none;
	font-weight: bold;
}

header nav {
	display: flex;
	gap: 1rem;
	flex-shrink: 0;
	margin-left: auto;
	padding-right: 20px;
}

header nav a {
	color: #f0f0f0;
	text-decoration: none;
	padding: 0.4rem 0.8rem;
	border-radius: 3px;
	transition: background 0.2s ease;
	white-space: nowrap;
	/* prevent wrapping */
}

header nav a:hover {
	background-color: #1c6644;
	color: #fff;
}

main {
	margin-top: var(--header-h);
	height: calc(100vh - var(--header-h));
	box-sizing: border-box;
	padding: 1rem 2rem;
}
</style>
