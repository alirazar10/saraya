import Pendant from "./Pendant";
import styles from "./PageHeader.module.css";

/** The opening of an inner page: eyebrow, large title, short intro, and the pendant swash. */
export default function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className={`wrap ${styles.header}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="h1">{title}</h1>
      <Pendant draw className={styles.swash} />
      {intro && <p className={`lede ${styles.intro}`}>{intro}</p>}
      {children}
    </header>
  );
}
