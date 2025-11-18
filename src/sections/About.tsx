// src/sections/About.tsx
import styles from './About.module.css';

const About = () => {
  return (
    <section id="about" className={styles.about}>
      <h2 className={styles.title}>About Me</h2>
      
      <div className={styles.aboutContent}>
        <p>
         I’m Mathesh N, a Computer Science Engineering student with a strong passion for modern technologies and real-world problem solving. I enjoy building software that is simple, efficient, and impactful.

My journey has been shaped by continuous learning—whether it’s developing machine learning models, experimenting with IoT solutions, or improving my skills in web development. I aim to contribute to meaningful projects where I can apply my technical knowledge, creativity, and problem-solving skills while continuing to grow professionally.
        </p>
        
      </div>

      <div className={styles.skills}>
          <h3 className={styles.skillsTitle}>My Skills</h3>
          <ul className={styles.skillsList}>
              <li>Python</li>
              <li>JavaScript</li>
             
              <li>SQL</li>
              <li>React.js</li>
              
              <li>MySQL</li>
              <li>MongoDB</li>
              <li>Git & GitHub</li>
              
          </ul>
      </div>
    </section>
  );
};

export default About;