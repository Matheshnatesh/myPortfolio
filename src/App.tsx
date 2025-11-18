import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import { useEffect } from "react";
import styles from './App.module.css';
import Certifications from "./sections/Certifications";

function App(){
  useEffect(()=>{
    const handleMouseMove = (e:MouseEvent) =>{
      const {clientX, clientY} = e;
      document.documentElement.style.setProperty('--mouse-x', `${clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return()=>{
      window.removeEventListener('mousemove', handleMouseMove);
    };

  },[]);

  return(
    <div className={styles.container}>
      <Navbar/>
      <Hero/>
      <Projects/>
      <About/>
      <Certifications/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App;