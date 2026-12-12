import DescriptionSection from "./DescriptionSubSection.jsx";
import FormSection from "./FormSubSection.jsx";
import styles from "./ContentSection.module.css";

export default function ContentSection({
	email,
	setEmail,
	emailSent,
	setEmailSent,
}) {
	return (
		<section className={styles.contentSectionContainer}>
			<DescriptionSection />
			<FormSection
				email={email}
				setEmail={setEmail}
				emailSent={emailSent}
				setEmailSent={setEmailSent}
			/>
		</section>
	);
}
