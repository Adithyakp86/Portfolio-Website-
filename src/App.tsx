import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import './App.css';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // EmailJS configuration (you'll need to create an account and get these IDs)
    const serviceID = 'YOUR_SERVICE_ID';
    const templateID = 'YOUR_TEMPLATE_ID';
    const userID = 'YOUR_USER_ID';
    
    // Template parameters
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_email: 'adithyakp82@gmail.com' // Your email
    };
    
    emailjs.send(serviceID, templateID, templateParams, userID)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        alert('Message sent successfully!');
        // Reset form
        setFormData({ name: '', email: '', message: '' });
      }, (error) => {
        console.log('FAILED...', error);
        alert('Failed to send message. Please try again.');
      });
  };

  const projects = [
    {
      title: 'AI-Powered Local Weather Forecasting System',
      description: 'A weather forecasting system that uses AI algorithms to predict local weather patterns with high accuracy.'
    },
    {
      title: 'Blockchain-Based Voting System',
      description: 'A secure and transparent voting system built on blockchain technology to ensure tamper-proof elections.'
    },
    {
      title: 'Agriculture Product Management System',
      description: 'A comprehensive system for managing agricultural products from farm to market, optimizing supply chains.'
    },
    {
      title: 'Weather Forecasting System for Precision Agriculture',
      description: 'Specialized weather prediction system designed for agricultural needs to optimize farming decisions.'
    },
    {
      title: 'Smart City (IoT – Traffic Control System)',
      description: 'An IoT-based traffic control system that optimizes traffic flow in urban environments using real-time data.'
    }
  ];

  const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Python', 'Java', 'Git', 'GitHub', 'Express', 'MERN'];

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <header className="navbar">
        <h1>Adithya K P</h1>
        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="dark-mode-toggle"
        >
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <div className="photo-placeholder">
              Photo
            </div>
            <h1><span>Adithya K P</span></h1>
            <p className="tagline">Developer | Problem Solver | Open Source Contributor</p>
            <p className="description">
              Final-year CSE student passionate about creating innovative solutions through code.
            </p>
            <div className="cta-buttons">
              <a href="#projects" className="btn primary">View Projects</a>
              <a href="#contact" className="btn secondary">Contact Me</a>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <h2>About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Hello! I'm Adithya, a final-year Computer Science and Engineering student with a passion for software development and problem-solving. 
                I enjoy creating efficient, scalable solutions and contributing to open-source projects.
              </p>
              <p>
                My journey in tech has equipped me with skills in various technologies, and I'm constantly learning and exploring new areas 
                to expand my expertise.
              </p>
            </div>
            <div className="skills">
              <h3>Skills</h3>
              <div className="skills-list">
                {skills.map((skill, index) => (
                  <span key={index} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="projects">
          <h2>Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <button className="learn-more">Learn More →</button>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="experience">
          <h2>Experience & Achievements</h2>
          <div className="experience-list">
            <div className="experience-item">
              <h3>GirlScript Summer of Code (GSSoC)</h3>
              <p>Contributed to 30+ open-source projects</p>
            </div>
            <div className="experience-item">
              <h3>Hackathons Participation</h3>
              <p>Participated in Hack Karnataka and other hackathons</p>
            </div>
            <div className="experience-item">
              <h3>Internships</h3>
              <p>Placeholder for internship experiences</p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>Contact Me</h2>
          <div className="contact-content">
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5} 
                    placeholder="Your Message"
                    required
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="btn primary"
                >
                  Send Message
                </button>
              </form>
            </div>
            <div className="social-links">
              <h3>Connect with me</h3>
              <a 
                href="https://github.com/Adithyakp86" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-item"
              >
                <div className="social-icon">GH</div>
                <span>GitHub</span>
              </a>
              <a 
                href="https://www.linkedin.com/in/adithyakp86?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-item"
              >
                <div className="social-icon linkedin">LI</div>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Adithya K P. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;