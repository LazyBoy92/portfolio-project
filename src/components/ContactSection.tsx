"use client";

import styles from "../styles/contactSection.module.css";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaInstagram,
  FaTiktok,
  FaLinkedin,
} from "react-icons/fa";

export default function ContactSection() {
  return (
    <section className={styles.container} id="contact">
      
      {/* LEFT SIDE */}
      <div className={styles.left}>
        <h1 className={styles.title}>
          Are you <span>having</span><br />Problems?
        </h1>

        <p className={styles.desc}>
          Please share your experience via the contact below right
        </p>

        <div className={styles.infoItem}>
          <FaMapMarkerAlt className={styles.icon} />
          <div>
            <strong>Address</strong>
            <p>Indonesia, Bekasi Regency | North Tambun District</p>
          </div>
        </div>

        <div className={styles.infoItem}>
          <FaPhoneAlt className={styles.icon} />
          <div>
            <strong>Number</strong>
            {/* isi nomer hape */}
            <p>085-435-534-45</p>
          </div>
        </div>

        <div className={styles.infoItem}>
          <FaEnvelope className={styles.icon} />
          <div>
            <strong>Email Me</strong>
            <p>ahmadmaulanan@gmail.com</p>
          </div>
        </div>

        <div className={styles.socials}>
          <FaWhatsapp />
          <FaInstagram />
          <FaTiktok />
          <FaLinkedin />
        </div>

        <div className={styles.contactLabel}>
          <span>CONTACT</span>
          <div className={styles.line}></div>
        </div>

        <p className={styles.copyright}>
          © 2024 <span>NoviceDesigner.id</span> | Ahmad Maulana
        </p>
      </div>

      {/* RIGHT SIDE FORM */}
      <div className={styles.right}>
        <form className={styles.form}>
          <label>Name</label>
          <input type="text" placeholder="Ahmad Maulana" />

          <label>Email</label>
          <input type="email" placeholder="ahmadmaulana@gmail.com" />

          <label>Message</label>
          <textarea placeholder="Type your message..." />

          <button type="submit">Send Message</button>
        </form>
      </div>

    </section>
  );
}
