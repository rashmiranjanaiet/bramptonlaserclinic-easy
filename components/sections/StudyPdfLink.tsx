import { ArrowUpRight, FileText } from "lucide-react";
import styles from "./StudyPdfLink.module.css";

type Study = {
  subject: string;
  description: string;
  file: string;
};

export default function StudyPdfLink({ subject, description, file }: Study) {
  return (
    <a
      className={styles.link}
      href={`/pdf/${file}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className={styles.pdf}>
        <FileText size={24} aria-hidden="true" />
        PDF
      </span>
      <div className={styles.copy}>
        <strong>{subject}</strong>
        <p>{description}</p>
      </div>
      <ArrowUpRight className={styles.arrow} size={20} aria-hidden="true" />
    </a>
  );
}
