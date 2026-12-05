import styles from "./FormSubSection.module.css";

export default function FormSection() {
	return (
		<form className={styles.formContainer}>
			<label htmlFor="email" className={styles.formLabel}>
				Email address
			</label>
			<br />
			<input
				type="email"
				name="email"
				id="email"
				placeholder="email@company.com"
				className={styles.inputField}
				autoComplete="off"
				required
				autoFocus
			/>

			<button type="submit" className={styles.submitBtn}>
				Subscribe to monthly newsletter
			</button>
		</form>
	);
}
