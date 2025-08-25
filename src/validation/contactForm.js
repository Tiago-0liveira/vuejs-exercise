export function validateContactForm(name, email, phone) {
	const errors = {};

	if (name.trim().length <= 5) errors.name = "Name must have at least 6 characters";
	if (!email.includes("@")) errors.email = "Valid email required";
	if (phone.trim().length !== 9) errors.phone = "Phone must be 9 digits long";
	if (![...phone].every(ch => ch >= "0" && ch <= "9")) errors.phone = "Phone must be all numeric";

	return errors;
}