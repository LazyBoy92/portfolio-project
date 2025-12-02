"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import styles from "../styles/skills.module.css";

type IconType = { src: string; alt: string };

export default function SkillsSection() {
  const [category, setCategory] = useState<"design" | "dev">("design");

  // REF + SCROLL TRIGGER
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, {
    once: false,
    margin: "-10% 0px",
  });

  // DESIGN TOOLS
  const designIcons: IconType[] = [
    { src: "/skills/figma.png", alt: "Figma" },
    { src: "/skills/visual-studio.png", alt: "VS Code" },
    { src: "/skills/photoshop.png", alt: "Photoshop" },
    { src: "/skills/illustrator.png", alt: "Illustrator" },
    { src: "/skills/gimp.png", alt: "GIMP" },
    { src: "/skills/inkscape.png", alt: "Inkscape" },
    { src: "/skills/krita.png", alt: "Krita" },
    { src: "/skills/kali-linux.png", alt: "Kali Linux" },
  ];

  // DEV SKILLS
  const devIcons: IconType[] = [
    { src: "/skills/js.png", alt: "JavaScript" },
    { src: "/skills/python.png", alt: "Python" },
    { src: "/skills/java.png", alt: "Java" },
    { src: "/skills/c.png", alt: "C++" },
    { src: "/skills/html.png", alt: "HTML" },
    { src: "/skills/css.png", alt: "CSS" },
    { src: "/skills/php.png", alt: "PHP" },
  ];

  const icons = category === "design" ? designIcons : devIcons;

  return (
    <section ref={sectionRef} id="skills" className={styles.skillsSection}>
      <div className={styles.inner}>
        
        {/* LEFT SIDE */}
        <div className={styles.left}>
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 40 }}
              animate={{
                opacity: inView ? 1 : 0,
                y: inView ? 0 : 40,
              }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <span className={styles.verticalText}>my expertise</span>

              <h2 className={styles.title}>
                Skills I have <br />
                <span className={styles.blue}>Mastered?</span>
              </h2>

              <div className={styles.line} />

              <p className={styles.description}>
                On the right is a list of programming languages and tools I'm learning little by little :3
              </p>

              <div className={styles.buttons}>
                <button
                  className={category === "dev" ? styles.btnPrimary : styles.btnOutline}
                  onClick={() => setCategory("dev")}
                >
                  Dev Skills (Basic)
                </button>

                <button
                  className={category === "design" ? styles.btnPrimary : styles.btnOutline}
                  onClick={() => setCategory("design")}
                >
                  Design Tools
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT SIDE GRID */}
        <div className={styles.right}>
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              className={styles.grid}
              initial={{ opacity: 0, y: 50 }}
              animate={{
                opacity: inView ? 1 : 0,
                y: inView ? 0 : 50,
              }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
            >
              {icons.map((icon, index) => (
                <motion.div
                  key={icon.src}
                  className={styles.card}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: inView ? 1 : 0,
                    scale: inView ? 1 : 0.85,
                  }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: "easeOut",
                  }}
                >
                  <Image
                    src={icon.src}
                    alt={icon.alt}
                    width={60}
                    height={60}
                    onError={() => console.warn("Missing image:", icon.src)}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
