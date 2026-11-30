import styles from "./DescriptionSubSection.module.css"

export default function DescriptionSection() {
	return (
        <>
            <h1 className={styles.title}>Stay updated!</h1>

            <p className={styles.text}>Join 60,000+ product managers receiving monthly updates on:</p>

            <ul className={styles.listContainer}>
                <li>Product discovery and building what matters</li>
                <li>Measuring to ensure updates are a success</li>
                <li>And much more!</li>
            </ul>
        </>
    )
}
