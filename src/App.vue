<script setup>
import ConfirmModal from "./components/ConfirmModal.vue"
import useAuthStore from './stores/authStore';

const authStore = useAuthStore();

</script>

<template>
	<header>
		<h2><router-link to="/">Contacts App</router-link></h2>
		<nav v-if="authStore.isAuthenticated">
			<div class="text">
				<span class="welcome">Welcome, </span>
				<span class="username">{{ authStore.user.username }}</span>
			</div>
			<button class="logout" @click="authStore.logout">Logout</button>
		</nav>
		<nav v-else>
			<router-link to="/auth/login"><button class="login">Login</button></router-link>
			<router-link to="/auth/signup"><button class="signup">Signup</button></router-link>
		</nav>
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

/* Header nav container */
header nav {
	display: flex;
	gap: 1rem;
	flex-shrink: 0;
	margin-left: auto;
	padding-right: 20px;
	align-items: center;
}

/* User info */
header nav .text {
	display: flex;
	align-items: center;
	background-color: #3a3a3a;
	padding: 0.3rem 0.6rem;
	border-radius: 6px;
	font-size: 0.95rem;
	color: #e0e0e0;
}

header nav .text .welcome {
	margin-right: 0.3rem;
	font-weight: 400;
	color: #bbb;
}

header nav .text .username {
	font-weight: bold;
	color: #fff;
}

/* Buttons */
header nav button {
	color: #fff;
	border: none;
	padding: 0.4rem 0.8rem;
	border-radius: 6px;
	cursor: pointer;
	font-size: 0.9rem;
	transition: background 0.2s ease, transform 0.1s ease;
}

header nav button.logout {
	background-color: #e53e3e;
}

header nav button.logout:hover {
	background-color: #c53030;
}

header nav button.login {
	background-color: #4a4ac4;
}

header nav button.login:hover {
	background-color: rgb(51, 51, 138)
}

header nav button.signup {
	background-color: #318a62;
}

header nav button.signup:hover {
	background-color: #2c7b57;
}

header nav button:hover {
	transform: translateY(-1px);
}

header nav button:active {
	transform: translateY(0);
}

/* Optional: spacing between user info and logout button */
header nav .text+button {
	margin-left: 0.5rem;
}


main {
	margin-top: var(--header-h);
	height: calc(100vh - var(--header-h));
	box-sizing: border-box;
	padding: 1rem 2rem;
}
</style>
