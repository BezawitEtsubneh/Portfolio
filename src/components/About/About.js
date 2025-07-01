import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCode, 
  faServer, 
  faMobile, 
  faPalette, 
  faRocket, 
  faLightbulb, 
  faUserTie 
} from '@fortawesome/free-solid-svg-icons';
import beza from '../images/myimage.JPG';
import './about.css';


const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const skills = [
    { icon: faCode, title: "Frontend", description: "React, TailwindCSS" },
    // { icon: faServer, title: "Backend", description: "Node.js, Express, MongoDB, Firebase" },
    // { icon: faMobile, title: "Mobile", description: "React Native, Flutter" },
    { icon: faPalette, title: "UI/UX", description: "Figma" },
    // { icon: faRocket, title: "DevOps", description: "Docker, AWS, CI/CD Pipelines" },
    // { icon: faLightbulb, title: "Testing", description: "Jest, Cypress, Testing Library" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="about-container"
    >
      <div className="about-wrapper">
        {/* Profile Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="profile-section"
        >
          <motion.div variants={itemVariants} className="profile-image-container">
            <div className="profile-image-wrapper">
              <img src={beza} alt="Bezawit Alemetsubneh" className="profile-image" />

              <div className="image-border-effect"></div>
            </div>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="profile-title">
            Hi, I'm <span className="text-gradient">Bezawit Etsubneh</span>
          </motion.h1>
          
          {/* <motion.p variants={itemVariants} className="profile-subtitle">
            Full Stack Developer & UI/UX Enthusiast
          </motion.p> */}
        </motion.div>

        {/* Skills Cards */}
        <motion.div
          variants={containerVariants}
          className="skills-grid"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                boxShadow: "0 10px 25px -5px rgba(0, 92, 92, 0.2)"
              }}
              className="skill-card"
            >
              <div className="skill-icon">
                <FontAwesomeIcon icon={skill.icon} />
              </div>
              <h3 className="skill-title">{skill.title}</h3>
              <p className="skill-description">{skill.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bio Section */}
        <motion.div
          variants={containerVariants}
          className="bio-section"
        >
          <motion.div variants={itemVariants} className="bio-card">
            <div className="bio-header">
              <FontAwesomeIcon icon={faUserTie} className="bio-icon" />
              <h2>My Professional Journey</h2>
            </div>
            <div className="bio-content">
  <p>
    My journey in tech began with a passion for problem-solving, leading me to master JavaScript, React, and modern web development. Starting with small projects, I've grown to build complex applications with elegant architectures and pixel-perfect UIs.
  </p>
  <p>
    Along the way, I've developed expertise in responsive design, state management, and performance optimization. My toolkit includes React Hooks, Context API, Redux, and modern CSS techniques - all applied with a focus on clean code and maintainability.
  </p>
  <p>
    What excites me most is the creative process of turning ideas into interactive experiences. Whether debugging tricky React render issues or designing smooth animations, I thrive on challenges that push my skills forward.
  </p>
  <p>
    My current focus is deepening my knowledge of advanced React patterns and backend integration, while mentoring others beginning their development journey. I believe great software balances technical excellence with intuitive design.
  </p>
</div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;