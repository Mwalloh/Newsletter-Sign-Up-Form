import styles from "./ImageSection.module.css";

export default function ImageSection() {
	return (
		<picture className={styles.imgContainer}>
			<source
				srcSet="images/illustration-sign-up-mobile.svg"
				media="(max-width: 600px)"
				className={styles.mobileImg}
			/>
			<source
				srcSet="images/illustration-sign-up-tablet.svg"
				media="(min-width: 600px) and (max-width: 1199px)"
				className={styles.tabletImg}
			/>

			<source
				srcSet="images/illustration-sign-up-desktop.svg"
				media="(min-width: 1200px)"
				className={styles.desktopImg}
			/>
			<img
				src="images/illustration-sign-up-mobile.svg"
				alt="Illustration image"
				className={styles.fallbackImg}
			/>
		</picture>
	);
}
