import { defineStore } from "pinia";

const STORAGE_KEYS = {
	USERS: "auth-users",
	USER: "auth-user"
}

const useAuthStore = defineStore("auth", {
	state: () => ({
		storedUsers: [],
		user: null,
	}),
	getters: {
		isAuthenticated: (state) => state.user !== null,
	},
	actions: {
		login(username, password) {
			const user = this.storedUsers.find(u => u.username === username && u.password === password);
			if (user) {
				this.user = user;
				this.saveUser();
				return true;
			}
			this.saveUser();
			return false;
		},
		logout() {
			this.user = null;
			this.saveUser()
		},
		isValidUsername(username) {
			return !this.storedUsers.find(u => u.username === username);
		},
		signup(username, password) {
			const newUser = {
				id: Date.now(),
				username,
				password
			};
			this.storedUsers.push(newUser);
			console.log(this.storedUsers)
			this.user = newUser;
			this.saveUsers();
			this.saveUser();
		},
		load() {
			try {
				const user = localStorage.getItem(STORAGE_KEYS.USER);
				if (user) {
					try {
						this.user = JSON.parse(user);
					} catch {
						localStorage.removeItem(STORAGE_KEYS.USER);
					}
				}
			} catch { }
			try {
				const users = localStorage.getItem(STORAGE_KEYS.USERS);
				if (users) {
					try {
						this.storedUsers = JSON.parse(users);
					} catch (error) {
						console.error(error)
						localStorage.removeItem(STORAGE_KEYS.USERS);
					}
				}
			} catch { }
		},
		saveUsers() {
			localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(this.storedUsers));
		},
		saveUser() {
			if (this.user) {
				localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(this.user));
			} else {
				localStorage.removeItem(STORAGE_KEYS.USER);
			}
		}
	}
})

export default useAuthStore;