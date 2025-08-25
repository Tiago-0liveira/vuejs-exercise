// stores/modal.js
import { defineStore } from "pinia"

const useModalStore = defineStore("modal", {
	state: () => ({
		isOpen: false,
		message: "",
		onConfirm: null,
	}),

	actions: {
		open({ text, onDelete }) {
			this.message = text
			this.onConfirm = onDelete
			this.isOpen = true
		},

		close() {
			this.isOpen = false
		},

		confirm() {
			if (this.onConfirm) this.onConfirm()
			this.close()
		}
	}
})


export default useModalStore;