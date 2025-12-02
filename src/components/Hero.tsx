"use client";

import React from "react";
import Image from "next/image";
import useAnimation from "../hooks/useAnimation";
import styles from "../styles/hero.module.css";

const Hero: React.FC = () => {
  // Section animation (masuk + keluar)
  const sectionRef = useAnimation("fadeInUp", "fadeOutDown");

  // Title (scale masuk + scale keluar)
  const titleRef = useAnimation("scaleInUp", "scaleOutDown");

  // Info block (fade masuk + fade keluar)
  const infoRef = useAnimation("fadeInUp", "fadeOutDown");

  // Description (fade masuk + fade keluar)
  const descRef = useAnimation("fadeInUp", "fadeOutDown");

  // Buttons (page transition smooth)
  const actionsRef = useAnimation("fadeInUp", "fadeOutDown");

  // Profile image (scale + fade masuk & keluar)
  const imageRef = useAnimation("scaleInUp", "scaleOutDown");

  return (
    <section ref={sectionRef} className={styles.heroSection}>
      <div className={styles.container}>

        {/* PROFILE IMAGE */}
        <div className={styles.card} ref={imageRef}>
          <Image 
            src="/profile.png" 
            alt="Ahmad Maulana" 
            width={500} 
            height={500} 
            className={styles.profileImage} 
            priority
          />
        </div>

        {/* MAIN CONTENT */}
        <div className={styles.content}>
          <p className={styles.kicker}>ABOUT ME</p>

          {/* TITLE */}
          <h1 ref={titleRef} className={styles.title}>
            Ahmad Maulana
          </h1>

          {/* INFO */}
          <div ref={infoRef} className={styles.infoBlock}>
            <ul className={styles.infoList}>
              <li><strong>Experience:</strong> Since 2023</li>
              <li><strong>Student:</strong> Informatics Engineering</li>
              <li><strong>Role:</strong> Frontend Developer | IT Tutor | Graphic Design & UI/UX Enthusiast | Software Development</li>
            </ul>
          </div>

          {/* DESCRIPTION */}
          <p ref={descRef} className={styles.description}>
            Currently building <span className={styles.highlight}>Creodex Digital Indonesia</span>, 
            a digital agency focusing on website development, IT solutions, 
            and modern digital services. Combining skills in frontend development, 
            UI/UX design, graphic design, and IT tutoring to deliver effective, 
            aesthetic, and functional digital solutions.
          </p>

          {/* BUTTONS */}
          <div ref={actionsRef} className={styles.actions}>
            <a href="#portfolio" className={styles.btn}>
              View My Work
            </a>
            <a href="#contact" className={styles.btnSecondary}>
              Get in Touch
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
