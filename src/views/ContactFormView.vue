<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import useContactStore from '../stores/contactStore';
import ContactForm from '../components/ContactForm.vue';

const route = useRoute();
const router = useRouter()

const contactStore = useContactStore();
const foundContact = computed(() => {
	try {
		console.log(contactStore.getAllContacts.length)
		const found = contactStore.getContactById(parseInt(route.params.id))
		if (!found && route.params.id) router.replace({ name: "NotFound" })
		return found;
	} catch (error) {
		router.replace({ name: "NotFound" })
	}
})
const mode = route.params.id ? 'edit' : 'create';

function submit(data) {
	if (mode === 'create') {
		contactStore.addContact(data);
	} else {
		contactStore.updateContact(route.params.id, data);
	}
}

</script>

<template>
	<ContactForm :contactData="foundContact" :mode="mode" @submit="submit" />
</template>