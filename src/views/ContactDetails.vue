<script setup>
import { computed, ref, watchEffect } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import useContactStore from '../stores/contactStore';
import useModalStore from '../stores/modal';
import useAuthStore from '../stores/authStore';

const route = useRoute();
const router = useRouter();
const contactStore = useContactStore();
const loading = ref(true);

const contact = computed(() => {
	const c = contactStore.getContactById(parseInt(route.params.id))
	loading.value = false;
	return c;
});
const authStore = useAuthStore();


watchEffect(() => {
	if (contact.value) {
		loading.value = false;
	}
});

// Edit contact
function editContact() {
	router.push({ name: 'ContactForm', params: { id: route.params.id } });
}

const modal = useModalStore()

function deleteContact() {
	modal.open({
		text: `Are you sure you want to delete ${contact.value.name || route.params.id}?`,
		onDelete: () => {
			try {
				contactStore.deleteContact(parseInt(route.params.id));
				router.push({ name: "Home" })
			} catch { }
		}
	})
}

</script>

<template>
	<div class="loading" v-if="loading">
		<h2>Loading</h2>
		<img src="/loading.svg" alt="Loading svg" />
	</div>
	<div class="contact-details" v-else-if="contact !== undefined">
		<div class="contact-content">
			<img class="contact-avatar" :src="contact.picture" alt="Contact Picture" />
			<div class="contact-info">
				<h1>{{ contact.name }}</h1>
				<p class="email">✉️ {{ contact.email }}</p>
				<p class="phone">📞 {{ contact.phone }}</p>
				<div class="buttons" v-if="authStore.isAuthenticated">
					<button class="edit-button" @click="editContact">Edit</button>
					<button class="delete-button" @click="deleteContact">Delete</button>
				</div>
			</div>
		</div>
	</div>

	<div v-else class="not-found">
		<p>Contact not found</p>
	</div>
</template>

<style scoped>
div.loading {
	display: flex;
	justify-content: space-around;
	align-items: center;
}

div.loading h2 {
	margin-right: 10px;
}

.contact-details {
	display: flex;
	flex-direction: column;
	margin-top: min(2rem, 5%);
	padding: 2rem;
	background: #1e1e1e;
	border-radius: 10px;
	color: #e0e0e0;
	box-sizing: border-box;
}

.back-btn:hover {
	opacity: 0.8;
}

.contact-content {
	display: flex;
	gap: 3rem;
	flex-wrap: wrap;
}

.contact-avatar {
	width: 200px;
	height: 200px;
	border-radius: 50%;
	object-fit: cover;
	border: 3px solid #42b983;
}

.contact-info {
	display: flex;
	flex-direction: column;
	align-items: start;
	gap: 1rem;
	max-width: 500px;
}

.contact-info .buttons {
	width: 100%;
	display: flex;
	align-items: center;
	gap: 1.5rem;
}

.contact-info .buttons button {
	background-color: #252525;
}

.contact-info .buttons .edit-button {
	color: yellow;
}

.contact-info .buttons .edit-button:hover {
	border-color: yellow;
}

.contact-info .buttons .delete-button {
	color: red;
}

.contact-info .buttons .delete-button:hover {
	border-color: red;
}


.contact-info h1 {
	margin: 0;
	font-size: 2.5rem;
	font-weight: 700;
	color: #ffffff;
}

.contact-info p {
	margin: 0.2rem 0;
	font-size: 1.2rem;
	color: #cccccc;
}

.not-found {
	display: flex;
	align-items: center;
	justify-content: center;
	flex: 1;
	font-size: 1.5rem;
	color: #a6a6a6;
}
</style>
