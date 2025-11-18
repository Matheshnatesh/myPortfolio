// src/components/ProjectCard.tsx
// src/components/ProjectCard.tsx
import type { Project } from '../sections/projectData'; // Import the type
 // Import the type
import styles from './ProjectCard.module.css';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import { IoDocumentTextOutline } from 'react-icons/io5';
import {motion} from 'framer-motion';


const cardVariants = {
    hidden: {y:50, opacity:0},
    visible: {y:0, opacity:1, transition:{duration:0.5}}
};

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <motion.div className={styles.card} variants={cardVariants}>
      <img src={project.imageSrc} alt={`${project.title} screenshot`} className={styles.cardImage} />
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDescription}>{project.description}</p>
        <ul className={styles.techStack}>
          {project.techStack.map((tech, index) => (
            <li key={index}>{tech}</li>
          ))}
        </ul>
        <div className={styles.cardLinks}>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub for ${project.title}`}>
            <FaGithub />
          </a>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${project.title}`}>
            <FiExternalLink />
          </a>
          {project.docsUrl && (
            <a href={project.docsUrl} target='_blank' aria-label={`Documentation for ${project.title}`}>
                <IoDocumentTextOutline/>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;