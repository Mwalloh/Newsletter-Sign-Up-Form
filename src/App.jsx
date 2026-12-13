import { useState } from "react";
import ImageSection from "./components/image-section/ImageSection.jsx";
import ContentSection from "./components/content-section/ContentSection.jsx";
import SuccessPage from "./components/success-page/SuccessPage.jsx";
import styles from "./App.module.css";

export default function App() {
	const [email, setEmail] = useState("");
	// Manage state of the form, either if it is submitted or not
	const [emailSent, setEmailSent] = useState(false);

	return (
		<section className={styles.appContainer}>
			{emailSent ? (
				<SuccessPage
					emailSent={emailSent}
					setEmailSent={setEmailSent}
					email={email}
					setEmail={setEmail}
				/>
			) : (
				<>
					<ImageSection />
					<ContentSection
						email={email}
						setEmail={setEmail}
						emailSent={emailSent}
						setEmailSent={setEmailSent}
					/>
				</>
			)}
		</section>
	);
}
