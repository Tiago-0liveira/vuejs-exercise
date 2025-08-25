<script setup>
import ContactCard from '../components/ContactCard.vue';
import useContactStore from '../stores/contactStore';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const contactStore = useContactStore();
const router = useRouter();
const viewMode = ref('grid'); // 'grid' or 'list'

function toggleView() {
	viewMode.value = viewMode.value === 'grid' ? 'list' : 'grid';
}

function addContact() {
	router.push('/contact/form');
}
</script>

<template>
	<div class="contacts-header">
		<h1>Contacts</h1>

		<div class="contacts-actions">
			<button @click="toggleView">
				{{ viewMode === 'grid' ? 'Switch to List' : 'Switch to Grid' }}
			</button>
			<button @click="addContact">Add Contact</button>
		</div>
	</div>

	<div v-if="contactStore.getAllContacts.length !== 0" :class="['contacts-container', viewMode]">
		<ContactCard v-for="contact in contactStore.getAllContacts" :key="contact.id" :id="contact.id" />
	</div>

	<div v-else class="no-contacts">
		<h2>No contacts available</h2>
		<button @click="addContact">Create a new Contact</button>
	</div>
</template>

<style scoped>
.contacts-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 1rem;
}

.contacts-actions button {
	margin-left: 0.5rem;
}

/* Scrollable container */
.contacts-container {
	max-height: 70vh;
	/* scrollable area */
	overflow-y: auto;
	padding: 0.5rem;
	display: flex;
	gap: 1rem;
}

/* Grid view */
.contacts-container.grid {
	flex-wrap: wrap;
}

/* List view */
.contacts-container.list {
	flex-direction: column;
}

/* Individual card styling overrides if needed */
.contacts-container .card {
	flex: 1 1 200px;
	/* responsive card size for grid */
	min-width: 200px;
}

/* Optional: smooth scrolling */
.contacts-container::-webkit-scrollbar {
	width: 8px;
}

.contacts-container::-webkit-scrollbar-thumb {
	background-color: rgba(0, 0, 0, 0.3);
	border-radius: 4px;
}

.no-contacts {
	display: flex;
	flex-direction: column;
	gap: 1rem;
	align-items: center;
}
</style>
