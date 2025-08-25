export function validateSignupForm(username, password) {
	const errors = {};

	if (username.trim().length < 3 || username.trim().length > 20) errors.username = "Name must have 3 <= len <= 20";
	if (password.trim().length < 6 || password.trim().length > 20) errors.password = "Password must have 6 <= len <= 20";

	return errors;
}