"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../styles/certificate.module.css";

export default function CertificateSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="certificate" ref={ref} className={styles.certificateSection}>
      {/* TITLE */}
     <h2 className={styles.titleCerti}>
                My 
                <span className={styles.blue}> Certificate</span>
              </h2>

      {/* CONTAINER */}
      <div className={styles.certificateContainer}>

        {/* CARD 1 */}
        <div
          className={`${styles.certificateCard} ${
            visible ? styles.visible : styles.exit
          }`}
        >
          <img src="/certificates/cert1.png" alt="Certificate" />
        </div>

        {/* CARD 2 */}
        <div
          className={`${styles.certificateCard} ${
            visible ? styles.visible : styles.exit
          }`}
        >
          <img src="/certificates/cert2.png" alt="Certificate" />
        </div>

        {/* CARD 3 */}
        <div
          className={`${styles.certificateCard} ${
            visible ? styles.visible : styles.exit
          }`}
        >
          <img src="/certificates/cert3.png" alt="Certificate" />
        </div>

      </div>
    </section>
  );
}
