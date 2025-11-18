export interface Project {
    title: string;
    description: string;
    imageSrc: string;
    techStack: string[];
    liveUrl: string;
    githubUrl: string;
    docsUrl?: string;
}

export const projects: Project[] = [
    {
  title: "Heart Disease Prediction",
  description: "A machine learning model that predicts heart disease using 13 medical attributes. Implemented Logistic Regression, KNN, and Random Forest, achieving 88.52% accuracy.",
  imageSrc: "/src/assets/heart_disease.png",
  techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
  liveUrl: "YOUR_LIVE_URL",
  githubUrl: "YOUR_GITHUB_REPO_URL",
  },

  {
  title: "IoT in Agriculture",
  description: "An IoT-based smart farming solution using sensors and automation to monitor soil moisture, temperature, crop conditions, and integrate drone systems for spraying and security.",
  imageSrc: "/src/assets/iot_agriculture.png",
  techStack: ["IoT Sensors", "Python", "Embedded Systems"],
  liveUrl: "YOUR_LIVE_URL",
  githubUrl: "YOUR_GITHUB_REPO_URL",
  },
  {
  title: "Statify",
  description: "A productivity web app featuring a financial tracker, habit tracker, and personalized calendar, built with a dark-themed, user-friendly UI.",
  imageSrc: "/src/assets/statify.png",
  techStack: ["React", "Node.js", "Chakra UI", "JavaScript"],
  liveUrl: "YOUR_LIVE_DEMO_URL",
  githubUrl: "YOUR_GITHUB_URL",
}


]