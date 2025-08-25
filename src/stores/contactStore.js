import { defineStore } from "pinia";

const useContactStore = defineStore("contacts", {
	state: () => ({
		contacts: [],
		fetchError: null,
		nextId: 1
	}),

	getters: {
		getAllContacts: (state) => state.contacts,
		getContactById: (state) => (id) => state.contacts.find(contact => contact.id === id),
		getNextDefaultPicture: (state) => `https://gravatar.com/avatar/${state.nextId}?s=400&d=robohash&r=x`
	},

	actions: {
		addContact(contact) {
			if (!this.isValidAction(contact, 'create').success) return
			
			this.contacts.push({ id: this.nextId++, ...contact });
			this.save()
		},
		updateContact(id, updatedContact) {
			if (!this.isValidAction(updatedContact, 'edit').success) return;

			const index = this.contacts.findIndex(contact => contact.id === Number(id));
			console.log(updatedContact)
			if (index !== -1) {
				console.log("inside")
				this.contacts[index] = updatedContact;
			}
			this.save()
		},
		isValidAction(data, mode) {
			const errors = {}
			let found = undefined;
			if (mode === 'create') {
				found = this.contacts.find(c => c.email === data.email || c.phone === data.phone)				
			} else {
				found = this.contacts.find(c => c.id !== data.id && (c.email === data.email || c.phone === data.phone));
			}
			if (found) {
				if (found.email === data.email) errors.email = "Email already exists!";
				if (found.phone === data.phone) errors.phone = "Phone already exists!";
			}

			return {success: found === undefined, errors};
		},
		deleteContact(id) {
			this.contacts = this.contacts.filter(contact => {
				return contact.id !== id
			});
			this.save()
		},
		load() {
			try {
				const savedData = localStorage.getItem("contacts")
				const contactsList = JSON.parse(savedData);
				if (contactsList instanceof Array && contactsList.every(c => 'id' in c && 'name' in c && 'email' in c && 'phone' in c)) {
					this.contacts = contactsList;
					this.nextId = contactsList.length ? Math.max(...contactsList.map(contact => contact.id)) + 1 : 1;
				}
			} catch (error) {
				// maybe show something
			}
		},
		save() {
			localStorage.setItem("contacts", JSON.stringify(this.contacts));
		}
	},
})

export default useContactStore;