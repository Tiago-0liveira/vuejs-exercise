<script setup>
import { useRoute, useRouter } from 'vue-router';
import AuthForm from '../components/AuthForm.vue';
import useAuthStore from "../stores/authStore";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

if (authStore.isAuthenticated) {
	router.replace({ name: "Home" });
}

if (!["login", "signup"].includes(route.params.mode)) {
	router.replace({ name: "Auth", params: { mode: "login" } });
}
</script>

<template>
	<AuthForm :mode="route.params.mode" @authenticated="router.push({ name: 'Home' })" />
</template>
