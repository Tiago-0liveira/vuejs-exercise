import { createRouter, createWebHistory } from 'vue-router';
import Home from './views/ContactList.vue';
import ContactDetails from './views/ContactDetails.vue';
import NotFound from "./views/NotFound.vue";
import ContactForm from './views/ContactFormView.vue';

const routes = [
	{ path: '/', name: 'Home', component: Home },
	{ path: '/contact/:id', name: 'Contact', component: ContactDetails },
	{ path: '/contact/form/:id?', name: 'ContactForm', component: ContactForm },
	{ path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
];

const router = createRouter({
	history: createWebHistory(),
	routes,
});

export default router;
