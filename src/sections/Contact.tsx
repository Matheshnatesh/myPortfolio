// src/sections/Contact.tsx
import styles from './Contact.module.css';

const Contact = () => {
  return (
    <section id="contact" className={styles.contact}>
      <h2 className={styles.title}>Get In Touch</h2>
      <p className={styles.text}>
        I'm currently open to new opportunities and collaborations. My inbox is always open, so feel free to reach out!
      </p>
      <a href="mailto:matheshnatesh@gmail.com" className={styles.emailButton}>
        Say Hello
      </a>
    </section>
  );
};

export default Contact;