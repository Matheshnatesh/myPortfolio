// src/sections/Certifications.tsx
import { motion } from 'framer-motion';
import { certifications } from './CertsData';
import styles from './Certifications.module.css';
import { FiExternalLink } from 'react-icons/fi';

const Certifications = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <section id="certifications" className={styles.certifications}>
      <h2 className={styles.title}>Licenses & Certifications</h2>
      <motion.div
        className={styles.list}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {certifications.map((cert, index) => (
          <motion.div key={index} className={styles.certItem} variants={itemVariants}>
            <div className={styles.certInfo}>
              <h3 className={styles.certName}>{cert.name}</h3>
              <p className={styles.certIssuer}>{cert.issuer}</p>
              <p className={styles.certDate}>{cert.date}</p>
            </div>
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.credentialLink}
              aria-label={`View credential for ${cert.name}`}
            >
              Show Credential <FiExternalLink />
            </a>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Certifications;