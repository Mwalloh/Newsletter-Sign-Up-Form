import { useState, useRef } from "react";
import styles from "./FormSubSection.module.css";

export default function FormSection({
	email,
	setEmail,
	emailSent,
	setEmailSent,
}) {
	// Manage the input field state, either it is empty or filled
	const [inputState, setInputState] = useState(false);

	function handleSubmit(e) {
		e.preventDefault();

		if (!email.includes("@") && email) return;

		if (!email) {
			setInputState(!inputState);

			// Remove error message on input field after 3 seconds
			setTimeout(() => setInputState(false), 5000);

			return;
		}

		setEmailSent(!emailSent);
	}

	return (
		<form className={styles.formContainer} onSubmit={handleSubmit} noValidate>
			<div className={styles.labelsContainer}>
				<label htmlFor="email" className={styles.formLabel}>
					Email address
				</label>

				{!email.includes("@") && email ? (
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
					!email.includes("@") && email
						? styles.errorInputField
						: styles.inputField
				}
				autoComplete="off"
				required
				autoFocus
				title="Enter your email address"
				value={email.trim()}
				onChange={(e) => setEmail(e.target.value)}
			/>

			<button type="submit" className={styles.submitBtn}>
				Subscribe to monthly newsletter
			</button>
		</form>
	);
}
