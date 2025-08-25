<script setup>
import { useModalStore } from "../stores/modal"

const modal = useModalStore()
</script>

<template>
	<transition name="modal-fade">
		<div v-if="modal.isOpen" class="modal-overlay">
			<div class="modal-container">
				<p class="modal-message">{{ modal.message }}</p>

				<div class="modal-actions">
					<button @click="modal.close()" class="btn-cancel">
						Cancel
					</button>
					<button @click="modal.confirm()" class="btn-delete">
						Delete
					</button>
				</div>
			</div>
		</div>
	</transition>
</template>

<style scoped>
/* Black ofuscated overlay background */
.modal-overlay {
	position: fixed;
	inset: 0;
	background: rgba(0, 0, 0, 0.7);
	display: flex;
	justify-content: center;
	align-items: center;
	z-index: 999;
}

/* Modal box */
.modal-container {
	background: rgb(46, 46, 46);
	border: 2px solid red;
	padding: 1.5rem;
	border-radius: 8px;
	box-shadow: 0 4px 12px rgba(138, 138, 138, 0.15);
	max-width: 400px;
	width: 100%;
}

/* Message text */
.modal-message {
	margin-bottom: 1rem;
	margin-top: 0;
	font-size: 16px;
	color: #e7e7e7;
}

/* Actions */
.modal-actions {
	display: flex;
	justify-content: flex-end;
	gap: 0.75rem;
}

/* Buttons */
.btn-cancel {
	background: #5a5a5a;
	border: none;
	padding: 0.5rem 1rem;
	border-radius: 6px;
	cursor: pointer;
	font-size: 14px;
}

.btn-cancel:hover {
	background: #4b4b4b;
}

.btn-delete {
	background: #e53e3e;
	color: white;
	border: none;
	padding: 0.5rem 1rem;
	border-radius: 6px;
	cursor: pointer;
	font-size: 14px;
}

.btn-delete:hover {
	background: #c53030;
}

/* ------------------- Modal Fade Animation ------------------- */

.modal-fade-enter-active,
.modal-fade-leave-active {
	transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
	opacity: 0;
}

.modal-fade-enter-to,
.modal-fade-leave-from {
	opacity: 1;
}


</style>
