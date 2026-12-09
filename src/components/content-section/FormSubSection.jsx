import { useState } from "react";
import styles from "./FormSubSection.module.css";

export default function FormSection() {
	const [email, setEmail] = useState("");

	function handleSubmit(e) {
		e.preventDefault();
		setEmail("");
	}


	return (
		<form className={styles.formContainer} onSubmit={handleSubmit}>
			<div className={styles.labelsContainer}>
				<label htmlFor="email" className={styles.formLabel}>
					Email address
				</label>

				{!email.includes("@") && email ? (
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
				value={email}
				onChange={(e) => setEmail(e.target.value)}
			/>

			<button type="submit" className={styles.submitBtn}>
				Subscribe to monthly newsletter
			</button>
		</form>
	);
}
