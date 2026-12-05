import ImageSection from "./components/image-section/ImageSection.jsx";
import ContentSection from "./components/content-section/ContentSection.jsx";
import styles from "./App.module.css";

export default function App() {
	return (
		<section className={styles.appContainer}>
			<ImageSection />
			<ContentSection />
		</section>
	);
}
