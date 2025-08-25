<script setup>
import { useRouter } from 'vue-router';
import ContactPicture from "./ContactPicture.vue";
import useModalStore from '../stores/modal';
import useContactStore from '../stores/contactStore';
import useAuthStore from '../stores/authStore';

const props = defineProps({
	id: {
		type: Number,
		required: true
	}
});

const router = useRouter();
const contactStore = useContactStore();
const contact = contactStore.getContactById(props.id);
const modal = useModalStore();
const authStore = useAuthStore();

function deleteContact() {
	modal.open({
		text: `Are you sure you want to delete ${contact.name || props.id}?`,
		onDelete: () => {
			try {
				contactStore.deleteContact(parseInt(props.id));
			} catch { }
		}
	})
}

function goToDetails() {
	router.push(`/contact/${props.id}`);
}

function editContact() {
	router.push(`/contact/form/${props.id}`);
}
const maxChars = 20

</script>

<template>
	<div class="contact-card" v-if="contact">
		<ContactPicture class="contact-picture" @click="goToDetails" :picture="contact.picture" :alt="contact.name" />
		<div class="contact-info">
			<h2 @click="goToDetails">{{ contact.name.slice(0, maxChars) }}{{ contact.name.length > maxChars ? '...' : ''
			}}</h2>
			<p class="email">✉️ {{ contact.email.slice(0, maxChars) }}{{ contact.email.length > maxChars ? '...' : '' }}
			</p>
			<p class="phone">📞 {{ contact.phone }}</p>
		</div>

		<div class="contact-actions" v-if="authStore.isAuthenticated">
			<button class="edit" @click="editContact">Edit</button>
			<button @click="deleteContact">Delete</button>
		</div>
	</div>

	<div v-else class="not-found">
		<p>Contact not found</p>
	</div>
</template>

<style scoped>
.contact-card {
	display: flex;
	align-items: center;
	gap: 1rem;
	padding: 1rem 1.5rem;
	margin-bottom: 1rem;
	border-radius: 12px;
	background: #2c2c2c;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
	transition: transform 0.2s ease, box-shadow 0.2s ease;
	position: relative;
}

.contact-picture:hover {
	cursor: pointer;
	transition: box-shadow 0.25s ease-out;
	box-shadow: 0 6px 14px rgba(189, 189, 189, 0.3);
}

.contact-card:hover {
	transform: translateY(-4px);
	box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.contact-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: self-start;
}

.contact-info h2 {
	margin: 0;
	font-size: 1.3rem;
	transition: color 0.2s;
	font-weight: 600;
	color: #ababab;
}

.contact-info h2:hover {
	color: #42b983;
	cursor: pointer;
}

.contact-info .email,
.contact-info .phone {
	margin: 0.2rem 0;
	font-size: 1rem;
	color: #6a6a6a;
}

.contact-actions {
	display: flex;
	height: 100%;
	flex-direction: column;
	gap: 1rem;
	justify-content: center
}

.contact-actions button {
	width: 75px;
	padding: 0.3rem 0.6rem;
	border: none;
	border-radius: 6px;
	cursor: pointer;
	font-size: 0.9rem;
	transition: background 0.2s;
}


.contact-actions button:hover {
	opacity: 0.8;
}

.contact-actions button:first-child {
	background: #42b983;
	color: white;
}

.contact-actions button:last-child {
	background: #e74c3c;
	color: white;
}

.not-found {
	padding: 1rem;
	border: 1px dashed #ccc;
	text-align: center;
	color: #a6a6a6;
	border-radius: 8px;
}
</style>
