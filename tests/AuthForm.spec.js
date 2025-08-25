import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AuthForm from '../src/components/AuthForm.vue'
import useAuthStore from '../src/stores/authStore'
import { validateSignupForm } from '../src/validation/authForm'

const routerPush = vi.fn()

vi.mock('vue-router', () => ({
	useRouter: () => ({ push: routerPush })
}))

vi.mock('../src/validation/authForm', () => ({
	validateSignupForm: vi.fn(() => ({}))
}))

describe('AuthForm.vue', () => {
	function factory(mode = 'login') {
		const wrapper = mount(AuthForm, {
			props: { mode },
			global: {
				plugins: [
					createTestingPinia({
						createSpy: () => vi.fn(),
						stubActions: false
					})
				]
			}
		})
		const authStore = useAuthStore()
		authStore.login = vi.fn(() => true)
		authStore.signup = vi.fn()
		authStore.isValidUsername = vi.fn(() => true)
		return { wrapper, authStore }
	}

	beforeEach(() => {
		vi.clearAllMocks()
	})

	const fillForm = async (wrapper, username = 'testuser', password = 'password123') => {
		await wrapper.find('#username').setValue(username)
		await wrapper.find('#password').setValue(password)
	}

	it('renders login title', () => {
		const { wrapper } = factory('login')
		expect(wrapper.find('h2').text()).toBe('Login')
	})

	it('renders signup title', () => {
		const { wrapper } = factory('signup')
		expect(wrapper.find('h2').text()).toBe('Sign Up')
	})

	it('logs in successfully', async () => {
		const { wrapper, authStore } = factory('login')
		await fillForm(wrapper)
		await wrapper.find('form').trigger('submit.prevent')
		expect(authStore.login).toHaveBeenCalledWith('testuser', 'password123')
		expect(wrapper.emitted().authenticated).toBeTruthy()
		expect(routerPush).toHaveBeenCalledWith('/')
	})

	it('shows error if login fails', async () => {
		const { wrapper, authStore } = factory('login')
		authStore.login.mockReturnValueOnce(false)
		await fillForm(wrapper)
		await wrapper.find('form').trigger('submit.prevent')
		expect(wrapper.text()).toContain('Invalid username or password')
	})

	it('signs up successfully', async () => {
		const { wrapper, authStore } = factory('signup')
		await fillForm(wrapper)
		await wrapper.find('form').trigger('submit.prevent')
		expect(authStore.signup).toHaveBeenCalledWith('testuser', 'password123')
		expect(wrapper.emitted().authenticated).toBeTruthy()
		expect(routerPush).toHaveBeenCalledWith('/')
	})

	it('shows error when username already exists', async () => {
		const { wrapper, authStore } = factory('signup')
		authStore.isValidUsername.mockReturnValueOnce(false)
		await fillForm(wrapper)
		await wrapper.find('form').trigger('submit.prevent')
		expect(wrapper.text()).toContain('Username already taken')
		expect(authStore.signup).not.toHaveBeenCalled()
	})

	it('shows validation errors from validateSignupForm', async () => {
		validateSignupForm.mockReturnValueOnce({ username: 'Too short' })
		const { wrapper, authStore } = factory('signup')
		await fillForm(wrapper)
		await wrapper.find('form').trigger('submit.prevent')
		expect(wrapper.text()).toContain('Too short')
		expect(authStore.signup).not.toHaveBeenCalled()
	})

	it('clears inputs after successful submit', async () => {
		const { wrapper } = factory('signup')
		await fillForm(wrapper)
		await wrapper.find('form').trigger('submit.prevent')
		expect(wrapper.find('#username').element.value).toBe('')
		expect(wrapper.find('#password').element.value).toBe('')
	})
})
