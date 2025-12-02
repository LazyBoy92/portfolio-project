"use client";

import { useState } from "react";
import styles from "../styles/portfolio.module.css";

export default function PortfolioSection() {
  const [active, setActive] = useState("All");

  const categories = ["All", "UI/UX Design", "Web Project", "Poster Design", "Logo Design"];

  const projects = [
    { id: 1, title: "UI/UX Project 1", img: "/portfolio/p1.png", category: "UI/UX Design" },
    { id: 2, title: "UI/UX Project 1", img: "/portfolio/p2.png", category: "UI/UX Design" },
    { id: 3, title: "UI/UX Project 1", img: "/portfolio/p3.png", category: "UI/UX Design" },
    { id: 4, title: "UI/UX Project 1", img: "/portfolio/p4.png", category: "UI/UX Design" },
    { id: 5, title: "Web Project 1", img: "/portfolio/p5.png", category: "Web Project" },
    { id: 6, title: "Poster Design 1", img: "/portfolio/p6.png", category: "Poster Design" },
  ];

  const filtered =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <section id="portfolio" className={styles.portfolioSection}>
      {/* TITLE */}
      <h2 className={styles.title}>
        My <span className={styles.blue}>Portfolio</span>
      </h2>

      {/* FILTER BUTTONS */}
      <div className={styles.filterContainer}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`${styles.filterBtn} ${
              active === cat ? styles.active : ""
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className={styles.grid}>
        {filtered.map((item) => (
          <div key={item.id} className={styles.card}>
            <img src={item.img} alt={item.title} />
            <p className={styles.cardTitle}>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
