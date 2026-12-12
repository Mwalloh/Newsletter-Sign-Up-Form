import styles from "./SuccessPage.module.css";

export default function SuccessPage({ email, emailSent, setEmailSent }) {
	return (
		<section className={styles.successContainer}>
			<img
				src="images/icon-success.svg"
				alt="Success Icon"
				className={styles.successImg}
			/>

			<h2 className={styles.successTitle}>Thanks for subscribing!</h2>

			<p className={styles.successText}>
				A confirmation email has been sent to <strong>{email}</strong>. Please
				open it and click the button inside to confirm your subscription
			</p>

			<button
				className={styles.successBtn}
				onClick={() => setEmailSent(!emailSent)}
			>
				Dismiss message
			</button>
		</section>
	);
}
