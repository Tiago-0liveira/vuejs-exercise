import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import ContactForm from '../src/components/ContactForm.vue'
import useContactStore from '../src/stores/contactStore'
import { validateContactForm } from '../src/validation/contactForm'

const routerPush = vi.fn()

vi.mock('vue-router', () => ({
	useRouter: () => ({ push: routerPush })
}))

vi.mock('../src/validation/contactForm', () => ({
	validateContactForm: vi.fn(() => ({}))
}))

describe('ContactForm.vue', () => {
	function factory(mode = 'create', contactData = {}) {
		const wrapper = mount(ContactForm, {
			props: { mode, contactData },
			global: {
				plugins: [
					createTestingPinia({
						createSpy: () => vi.fn(),
						stubActions: false
					})
				]
			}
		})
		const contactStore = useContactStore()
		contactStore.getNextDefaultPicture = 'default.jpg'
		contactStore.isValidAction = vi.fn(() => ({ success: true, errors: {} }))
		return { wrapper, contactStore }
	}

	beforeEach(() => {
		vi.clearAllMocks()
	})

	const fillForm = async (wrapper) => {
		await wrapper.find('#name').setValue('John Doe')
		await wrapper.find('#email').setValue('john@example.com')
		await wrapper.find('#phone').setValue('123456789')
		await wrapper.find('#picture').setValue('http://image.jpg')
	}

	it('renders create title', () => {
		const { wrapper } = factory()
		expect(wrapper.find('h2').text()).toContain('Create New Contact')
	})

	it('renders edit title', () => {
		const { wrapper } = factory('edit')
		expect(wrapper.find('h2').text()).toContain('Edit Contact')
	})

	it('emits submit and navigates on valid form', async () => {
		const { wrapper } = factory()
		await fillForm(wrapper)
		await wrapper.find('form').trigger('submit.prevent')
		expect(wrapper.emitted().submit).toBeTruthy()
		expect(routerPush).toHaveBeenCalledWith('/')
	})

	it('does not submit when form validation fails', async () => {
		validateContactForm.mockReturnValueOnce({ name: 'Name is required' })
		const { wrapper } = factory()
		await wrapper.find('#name').setValue('')
		await wrapper.find('#email').setValue('john@example.com')
		await wrapper.find('#phone').setValue('123456789')
		await wrapper.find('#picture').setValue('http://image.jpg')
		await wrapper.find('form').trigger('submit.prevent')
		expect(wrapper.emitted().submit).toBeFalsy()
		expect(wrapper.text()).toContain('Name is required')
	})

	it('shows errors when store validation fails', async () => {
		const { wrapper, contactStore } = factory()
		contactStore.isValidAction.mockReturnValueOnce({
			success: false,
			errors: { email: 'Email already exists' }
		})
		await fillForm(wrapper)
		await wrapper.find('form').trigger('submit.prevent')
		expect(wrapper.text()).toContain('Email already exists')
	})

	it('sets default picture when button is clicked', async () => {
		const { wrapper } = factory()
		await wrapper.find('.label-button button').trigger('click.prevent')
		expect(wrapper.find('#picture').element.value).toBe('default.jpg')
	})

	it('resets form after successful submit', async () => {
		const { wrapper } = factory()
		await fillForm(wrapper)
		await wrapper.find('form').trigger('submit.prevent')
		expect(wrapper.find('#name').element.value).toBe('')
		expect(wrapper.find('#email').element.value).toBe('')
		expect(wrapper.find('#phone').element.value).toBe('')
		expect(wrapper.find('#picture').element.value).toBe('')
	})
})
