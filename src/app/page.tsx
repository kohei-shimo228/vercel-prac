"use client";

import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>Vercel Practice</h1>
        <p style={styles.description}>
          Next.js + TypeScript の最小限 SPA です。
          <br />
          Vercel へのデプロイを練習しましょう。
        </p>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>カウンター</h2>
          <p style={styles.count}>{count}</p>
          <div style={styles.buttons}>
            <button
              style={styles.button}
              onClick={() => setCount((c) => c - 1)}
            >
              -1
            </button>
            <button
              style={{ ...styles.button, ...styles.resetButton }}
              onClick={() => setCount(0)}
            >
              リセット
            </button>
            <button
              style={styles.button}
              onClick={() => setCount((c) => c + 1)}
            >
              +1
            </button>
          </div>
        </div>

        <div style={styles.links}>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.link}
          >
            Next.js Docs &rarr;
          </a>
          <a
            href="https://vercel.com/docs"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.link}
          >
            Vercel Docs &rarr;
          </a>
        </div>

        <footer style={styles.footer}>
          <p>
            Powered by{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js
            </a>{" "}
            &{" "}
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vercel
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "2rem",
  },
  container: {
    maxWidth: "600px",
    width: "100%",
    textAlign: "center",
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: 700,
    marginBottom: "0.5rem",
  },
  description: {
    fontSize: "1.1rem",
    color: "var(--muted)",
    marginBottom: "2rem",
  },
  card: {
    border: "1px solid var(--border)",
    borderRadius: "12px",
    padding: "2rem",
    marginBottom: "2rem",
  },
  cardTitle: {
    fontSize: "1.2rem",
    marginBottom: "1rem",
  },
  count: {
    fontSize: "3rem",
    fontWeight: 700,
    margin: "1rem 0",
    color: "var(--accent)",
  },
  buttons: {
    display: "flex",
    gap: "0.75rem",
    justifyContent: "center",
  },
  button: {
    padding: "0.5rem 1.5rem",
    fontSize: "1rem",
    fontWeight: 600,
    border: "1px solid var(--border)",
    borderRadius: "8px",
    background: "var(--accent-light)",
    color: "var(--foreground)",
    cursor: "pointer",
  },
  resetButton: {
    background: "transparent",
  },
  links: {
    display: "flex",
    gap: "1.5rem",
    justifyContent: "center",
    marginBottom: "2rem",
  },
  link: {
    fontSize: "1rem",
    fontWeight: 500,
  },
  footer: {
    color: "var(--muted)",
    fontSize: "0.875rem",
  },
};
