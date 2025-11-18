import styles from './Hero.module.css';
import {FaGithub, FaLinkedin} from 'react-icons/fa';
import {HiOutlineMail} from 'react-icons/hi';
import {IoDocumentTextOutline} from 'react-icons/io5';

const Hero = () =>{
    return(
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1 className={styles.name}>Mathesh Natesh</h1>
                <p className={styles.tagline}>
                    A Computer Science student in building scalable full-stack applications.
                </p>
                <div className={styles.socialLinks}>
                    <a href="https://github.com/Matheshnatesh" target='_blank'  aria-label='GitHub'>
                        <FaGithub/>
                    </a>
                    <a href="https://www.linkedin.com/in/mathesh-natesh?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target='_blank' aria-label='LinkedIn'>
                        <FaLinkedin/>
                    </a>
                    <a href="mailto:matheshnatesh@gmail.com.com" aria-label='Email'>
                        <HiOutlineMail/>
                    </a>
                </div>
                <div className={styles.ctaButtons}>
                    <a href="#projects" className={styles.ctaButton}>View My Work</a>
                    <a href="https://drive.google.com/file/d/1YjVOve6J1kFXWeXD3AGXVXPCz6-6WRD_/view?usp=drivesdk" target='_blank' className={styles.ctaButton}>
                        <IoDocumentTextOutline/>View Resume
                    </a>
                </div>
            </div>
        </section>
    )
}
export default Hero;