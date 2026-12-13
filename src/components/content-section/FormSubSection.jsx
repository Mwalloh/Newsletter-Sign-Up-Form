import { useState } from "react";
import styles from "./FormSubSection.module.css";

export default function FormSection({
	email,
	setEmail,
	emailSent,
	setEmailSent,
}) {
	// regex to check if an email is valid
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
	// Manages an error that displays if the form is submitted when empty
	const [inputState, setInputState] = useState(false);
	// Manages an error that displays when the user submits an invalid email
	const [invalidEmail, setInvalidEmail] = useState(false)

	function handleSubmit(e) {
		e.preventDefault();

		if (!emailRegex.test(String(email).trim()) && email) {
			setInvalidEmail(!invalidEmail)

			setTimeout(() => {
				setInvalidEmail(false);
				setEmail("")
			}, 5000)
			return
		};

		if (!email) {
			setInputState(!inputState);

			// Remove error message on input field after 3 seconds
			setTimeout(() => setInputState(false), 5000);

			return;
		}

		return setEmailSent(!emailSent); 
		
	}

	return (
		<form className={styles.formContainer} onSubmit={handleSubmit} noValidate>
			<div className={styles.labelsContainer}>
				<label htmlFor="email" className={styles.formLabel}>
					Email address
				</label>

				{invalidEmail ? (
					<span className={styles.errorMessage}>Valid email required</span>
				) : inputState ? (
					<span className={styles.errorMessage}>Valid email required</span>
				) : null}
			</div>

			<br />
			<input
				type="email"
				name="email"
				id="email"
				placeholder="email@company.com"
				className={
					invalidEmail
						? styles.errorInputField
						: styles.inputField
				}
				autoComplete="off"
				required
				autoFocus
				title="Enter your email address"
				value={email}
				onChange={(e) => setEmail(e.target.value.trim())}
			/>

			<button type="submit" className={styles.submitBtn}>
				Subscribe to monthly newsletter
			</button>
		</form>
	);
}
