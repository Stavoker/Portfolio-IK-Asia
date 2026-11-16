import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Not found",
};

export default function NotFound() {
  return (
    <main className={styles.page}>
      <p className={styles.kicker}>404</p>
      <h1>This page is not in the archive.</h1>
      <Link href="/">Back to the portfolio</Link>
    </main>
  );
}
