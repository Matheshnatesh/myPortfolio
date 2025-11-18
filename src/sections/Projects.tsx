// src/sections/Projects.tsx
import { motion } from 'framer-motion'; // 1. Import motion
import ProjectCard from '../components/ProjectCard';
import { projects } from './projectData';
import styles from './Projects.module.css';

const Projects = () => {
  return (
    <section id="projects" className={styles.projects}>
      <h2 className={styles.title}>Featured Projects</h2>
      {/* 2. Wrap the grid in a motion.div */}
      <motion.div 
        className={styles.grid}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        transition={{ staggerChildren: 0.2 }} // 4. Animate children one by one
      >
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} /> // We will animate the card itself
        ))}
      </motion.div >
    </section>
  );
};

export default Projects;