export function validateSignupForm(name, password) {
	const errors = {};

	if (name.trim().length < 3 || name.trim().length > 20) errors.name = "Name must have 3 <= len <= 20";
	if (password.trim().length < 6 || password.trim().length > 20) errors.password = "Password must have 6 <= len <= 20";

	return errors;
}