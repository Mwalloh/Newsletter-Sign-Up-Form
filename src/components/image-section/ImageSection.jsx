import styles from "./ImageSection.module.css"

export default function ImageSection() {
	return (
		<section className={styles.imageContainer}>
			<img
			className={styles.image}
				src="images/illustration-sign-up-mobile.svg"
				alt="Illustration image"
			/>
		</section>
	);
}
