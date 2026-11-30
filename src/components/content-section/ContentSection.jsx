import DescriptionSection from "./DescriptionSubSection.jsx";
import FormSection from "./FormSubSection.jsx";
import styles from "./ContentSection.module.css"

export default function ContentSection() {
	return (
		<section className={styles.contentSectionContainer}>
			<DescriptionSection />
			<FormSection />
		</section>
	);
}
