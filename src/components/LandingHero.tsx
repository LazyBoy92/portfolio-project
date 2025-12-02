"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion"; 
import useAnimation from "../hooks/useAnimation";
import styles from "../styles/landing.module.css";
import Typewriter from "./Typewriter";

const socials = [
  { href: "https://github.com/reannenaa", src: "/icons/github.png", alt: "GitHub" },
  { href: "https://www.instagram.com/_atha.svn/?utm_source=ig_web_button_share_sheet", src: "/icons/instagram.png", alt: "Instagram" },
  { href: "https://www.tiktok.com/@your-profile", src: "/icons/tiktok.png", alt: "TikTok" },
  { href: "https://www.linkedin.com/in/ahmad-maulana-218233393", src: "/icons/linkedin.png", alt: "LinkedIn" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -40, transition: { duration: 0.6 } }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0, transition: { duration: 0.6 } }
};

const LandingHero: React.FC = () => {
  const ref = useAnimation("fadeInUp", "fadeOutAll");

  return (
    <motion.section
      ref={ref}
      className={styles.landing}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className={styles.container}>
        <div className={styles.inner}>

          {/* TYPEWRITER TITLE */}
          <motion.h1
            className={styles.title}
            variants={fadeInUp}
            transition={{ duration: 0.8 }}
          >
            <Typewriter
              texts={["Ahmad Maulana", "My Name Is"]}
              speed={70}
              deleteSpeed={35}
              pauseAfterType={1000}
              pauseAfterDelete={400}
              loop={true}
              className={styles.typewriterText}
            />
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className={styles.subtitle}
            variants={fadeInUp}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            Hi, I’m Ahmad — UI/UX Designer & Web Developer. Founder of{" "}
            <span className={styles.handle}>@novicedesigner.id</span>
          </motion.p>

          {/* Actions */}
          <motion.div
            className={styles.actions}
            variants={fadeInUp}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <a href="#portfolio" className={styles.primary}>
              View Portfolio
            </a>
            <a href="#contact" className={styles.secondary}>
              Let's Work Together.
            </a>
          </motion.div>
        </div>
      </div>

      {/* Social Icons */}
      <motion.ul
        className={styles.socials}
        aria-hidden
        variants={fadeIn}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {socials.map((s) => (
          <motion.li
            key={s.src}
            className={styles.socialItem}
            variants={fadeInUp}
            transition={{ duration: 0.7 }}
          >
            <a href={s.href} target="_blank" rel="noreferrer" className={styles.socialLink}>
              <Image src={s.src} alt={s.alt} width={22} height={22} />
            </a>
          </motion.li>
        ))}
      </motion.ul>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scroll}
        variants={fadeInUp}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <div className={styles.scrollText}>SCROLL</div>
        <div className={styles.scrollLine} />
      </motion.div>
    </motion.section>
  );
};

export default LandingHero;
