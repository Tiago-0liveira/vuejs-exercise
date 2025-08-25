<script setup>
import { ref, watch, computed, onUnmounted, onMounted } from 'vue';
import useContactStore from '../stores/contactStore';
import ContactPicture from "./ContactPicture.vue";
import { validateContactForm } from "../validation/contactForm";
import { useRouter } from 'vue-router';

const STORAGE_KEY = "new-contact-form-data";

const getDefaultFormValues = () => ({
	name: '',
	email: '',
	phone: '',
	picture: ''
});

// Props to make it reusable
const props = defineProps({
	contactData: {
		type: Object,
		default: () => ({ name: "", email: "", phone: "", picture: "" })
	},
	mode: {
		type: String,
		default: 'create' // 'create' or 'edit'
	}
});
const router = useRouter()
const emit = defineEmits(['submit']);

const contactStore = useContactStore();

const form = ref({ ...props.contactData });
const errors = ref({});
const defaultPicture = computed(() => contactStore.getNextDefaultPicture);

function setDefaultPicture() {
	form.value.picture = defaultPicture.value;
}

onMounted(() => {
	if (props.mode !== "create") return;
	try {
		/* get saved form data */
		const savedFormData = localStorage.getItem(STORAGE_KEY);
		if (savedFormData) {
			const parsedValue = JSON.parse(savedFormData);
			if (parsedValue instanceof Object && Object.keys(getDefaultFormValues()).every(key => key in parsedValue)) {
				form.value = { ...parsedValue };
				localStorage.removeItem(STORAGE_KEY);
			}
		}
	} catch { }
})

onUnmounted(() => {
	if (props.mode === 'create') {
		const stringyfied = JSON.stringify(form.value)
		localStorage.setItem(STORAGE_KEY, stringyfied);
	}
})

function handleSubmit() {
	/* form validation */
	const validationErrors = validateContactForm(form.value.name, form.value.email, form.value.phone);
	if (Object.keys(validationErrors).length > 0) {
		errors.value = validationErrors
		return;
	}
	/* check if email and phone are unique */
	const validActionData = contactStore.isValidAction(form.value, props.mode)
	if (!validActionData.success) {
		errors.value = validActionData.errors
		return;
	}
	emit('submit', { ...form.value });
	form.value = getDefaultFormValues();
	router.push("/");
}
</script>

<template>
	<div class="wrapper">
		<form @submit.prevent="handleSubmit" class="contact-form">
			<div class="form-header">
				<div class="header-text">
					<h2 :class="props.mode">{{ props.mode === 'create' ? 'Create New Contact' : 'Edit Contact' }}</h2>
					<span class="picture" v-if="!form.picture">Your picture will appear here</span>
				</div>
				<ContactPicture v-if="form.picture" :picture="form.picture" alt="User avatar" />
			</div>
			<div class="form-group">
				<label for="name">Name</label>
				<label class="error" for="name" v-if="errors.name">{{ errors.name }}</label>
				<input id="name" name="name" v-model.trim="form.name" placeholder="Enter your name" autocomplete="name" required />
			</div>

			<div class="form-group">
				<label for="email">Email</label>
				<label class="error" for="email" v-if="errors.email">{{ errors.email }}</label>
				<input id="email" name="email" v-model.trim="form.email" autocomplete="email" inputmode="email"
					placeholder="Enter your email" type="email" required />
			</div>

			<div class="form-group">
				<label for="phone">Phone</label>
				<label class="error" for="phone" v-if="errors.phone">{{ errors.phone }}</label>
				<input id="phone" name="phone" v-model.trim="form.phone" autocomplete="tel" minlength="9" maxlength="9"
					placeholder="Enter your phone number" required />
			</div>

			<div class="form-group">
				<div class="label-button">
					<label for="picture">Picture URL</label><button :disabled="form.picture === defaultPicture"
						@click.prevent="setDefaultPicture">Set Default</button>
				</div>
				<label class="error" for="picture" v-if="errors.picture">{{ errors.picture }}</label>
				<input id="picture" name="picture" v-model.trim="form.picture" required placeholder="Enter your picture URL"
					inputmode="url" autocomplete="url" />
			</div>

			<button type="submit" class="submit-btn" :class="props.mode">
				{{ props.mode === 'create' ? 'Create' : 'Update' }}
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

.contact-form {
	display: flex;
	flex-direction: column;
	gap: 1rem;
	width: clamp(350px, 100%, 500px);
	margin: 0 auto;
	padding: 1.5rem;
	background: #2c2c2c;
	border-radius: 12px;
}

.form-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	height: 85px;
}

.form-header div h2 {
	margin: 0;
}

.form-header div h2.edit {
	color: yellow;
}

.form-header div h2.create {
	color: #42b983;
}

.form-header div.header-text span.picture {
	color: #6c6c6c;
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
}

.form-group .label-button {
	display: flex;
	justify-content: space-between;
	width: 100%;
	align-items: center;
}

.form-group .label-button button {
	padding: 0.2rem 0.5rem;
	border: none;
	border-radius: 6px;
	background: #42b983;
	color: #fff;
	cursor: pointer;
	font-size: 0.8rem;
	transition: opacity 0.2s;
}

.form-group .label-button button:disabled {
	background: #225d43;
}

.form-group .label-button button:disabled:hover {
	cursor: not-allowed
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

.submit-btn.create {
	background: #42b983;
}

.submit-btn.edit {
	background: rgb(141, 165, 18);
}

.submit-btn:hover {
	opacity: 0.8;
}
</style>
