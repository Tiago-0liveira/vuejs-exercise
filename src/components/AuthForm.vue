<script setup>
import { ref, computed } from 'vue';
import useAuthStore from '../stores/authStore';
import { validateSignupForm } from '../validation/authForm';
import { useRouter } from 'vue-router';

// Props to toggle between login/signup
const props = defineProps({
	mode: {
		type: String,
		default: 'login' // 'login' or 'signup'
	}
});

const emit = defineEmits(['authenticated']);

const username = ref('');
const password = ref('');
const errors = ref({});
const authStore = useAuthStore()
const router = useRouter();

function handleSubmit() {
	errors.value = validateSignupForm(username.value, password.value);
	console.log(errors.value);
	if (Object.keys(errors.value).length > 0) return;

	const validationErrors = validateSignupForm(username.value, password.value);
	if (Object.keys(validationErrors).length > 0) {
		errors.value = validationErrors;
		return;
	}
	if (props.mode === "login") {
		if (!authStore.login(username.value, password.value)) {
			errors.value.username = "Invalid username or password";
			return;
		}
	} else {
		if (!authStore.isValidUsername(username.value)) {
			errors.value.username = "Username already taken";
			return;
		}
		authStore.signup(username.value, password.value);
	}
	emit('authenticated', username.value, password.value);
	username.value = '';
	password.value = '';
	router.push("/");
}
</script>

<template>
	<div class="wrapper">
		<form @submit.prevent="handleSubmit" class="auth-form">
			<h2 :class="props.mode">{{ props.mode === 'login' ? 'Login' : 'Sign Up' }}</h2>

			<div class="form-group">
				<label for="username">Username</label>
				<label class="error" v-if="errors.username">{{ errors.username }}</label>
				<input id="username" name="username" v-model.trim="username" minlength="3" maxlength="20" autocomplete="username"
					placeholder="Enter your username" required />
			</div>

			<div class="form-group">
				<label for="password">Password</label>
				<label class="error" v-if="errors.password">{{ errors.password }}</label>
				<input id="password" name="password" type="password" v-model.trim="password" minlength="6"
					autocomplete="current-password" maxlength="20" placeholder="Enter your password" required />
			</div>

			<button type="submit" class="submit-btn" :class="props.mode">
				{{ props.mode === 'login' ? 'Login' : 'Sign Up' }}
			</button>
		</form>
	</div>
</template>

<style scoped>
.wrapper {
	width: 100%;
	height: 100%;
	display: flex;
	justify-content: center;
	align-items: center;
}

.auth-form {
	display: flex;
	flex-direction: column;
	gap: 1rem;
	width: clamp(300px, 100%, 400px);
	padding: 2rem;
	background: #2c2c2c;
	border-radius: 12px;
}

.auth-form h2.login {
	color: #4a4ac4;
	margin-bottom: 1rem;
}

.auth-form h2.signup {
	color: #318a62;
	margin-bottom: 1rem;
}

.form-group {
	display: flex;
	flex-direction: column;
	align-items: start;
}

.form-group label {
	color: #cccccc;
	margin-bottom: 0.3rem;
}

.form-group label.error {
	color: red;
	font-size: 0.85rem;
}

.form-group input {
	width: 100%;
	padding: 0.5rem;
	border-radius: 6px;
	border: 1px solid #555;
	background: #1e1e1e;
	color: #fff;
	box-sizing: border-box;
}

.submit-btn {
	padding: 0.6rem;
	border: none;
	border-radius: 6px;
	color: #fff;
	cursor: pointer;
	font-size: 1rem;
	transition: opacity 0.2s;
}

.submit-btn.login {
	background: #4a4ac4;
}

.submit-btn.signup {
	background: #318a62;
}

.submit-btn:hover {
	opacity: 0.8;
}
</style>
