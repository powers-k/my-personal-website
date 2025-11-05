import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

// Bootstrap CSS is loaded via CDN in the artifact environment
const styles = `
  .navbar {
    background-color:rgb(27, 92, 79);
    padding: 1rem 0;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }
  
  .navbar-brand {
    color: #fff !important;
    font-size: 1.5rem;
    font-weight: bold;
  }
  
  .nav-link {
    color: #ecf0f1 !important;
    margin: 0 1rem;
    transition: color 0.3s ease;
  }
  
  .nav-link:hover,
  .nav-link.active {
    color:rgb(152, 238, 182) !important;
  }
  
  .hero-section {
    background: linear-gradient(135deg,rgb(151, 202, 171) 0%,rgb(7, 91, 50) 100%);
    color: white;
    padding: 5rem 0;
    text-align: center;
  }
  
  .hero-section h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
  }
  
  .content-section {
    padding: 4rem 0;
    min-height: 60vh;
  }
  
  .about-card,
  .contact-card {
    background: white;
    border-radius: 10px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    margin-bottom: 2rem;
  }
  
  .skill-badge {
    display: inline-block;
    background-color:rgb(37, 175, 138);
    color: white;
    padding: 0.5rem 1rem;
    margin: 0.25rem;
    border-radius: 20px;
    font-size: 0.9rem;
  }
  
  .contact-form .form-control {
    margin-bottom: 1rem;
    border-radius: 5px;
    border: 1px solid #ddd;
    padding: 0.75rem;
  }
  
  .btn-primary {
    background-color:rgb(77, 77, 77);
    border: none;
    padding: 0.75rem 2rem;
    border-radius: 5px;
    transition: background-color 0.3s ease;
  }
  
  .btn-primary:hover {
    background-color:rgb(41, 185, 77);
  }
  
  .footer {
    background-color:rgb(27, 92, 79);
    color: white;
    text-align: center;
    padding: 2rem 0;
    margin-top: 4rem;
  }
`;

export default function PersonalWebsite() {
  const [currentPage, setCurrentPage] = useState('home');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get credentials from environment variables
  const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
  const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
  const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been sent.`);
    setFormData({ name: '', email: '', message: '' });
  };

  const renderHome = () => (
    <>
      <div className="hero-section">
        <div className="container">
          <h1>Welcome to My Website</h1>
          <p className="lead">Hi, I'm a passionate <b>Full-Stack Developer</b> with strong foundation in scalable, high-throughput, low-latency web applications. I am a creative problem solver eager to contribute to distributed systems and grow in mentorship-first environments. Known for adaptability, I bring a unique perspective from 10+ years as a professional dancer and instructor combining discipline and collaboration with strong technical skills.</p>
        </div>
      </div>
      <div className="content-section">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card">
                <div className="card-body text-center">
                  <h3>🎨 Creative Design</h3>
                  <p>Crafting beautiful and intuitive user interfaces</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card">
                <div className="card-body text-center">
                  <h3>💻 Clean Code</h3>
                  <p>Writing maintainable and efficient solutions</p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card">
                <div className="card-body text-center">
                  <h3>🚀 Fast Performance</h3>
                  <p>Optimizing for the best user experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderAbout = () => (
    <div className="content-section">
      <div className="container">
        <h2 className="mb-4">About Me</h2>
        <div className="about-card">
          <h3>Hello! I'm a Kaitlyn Powers</h3>
          <p className="lead">
            a Full-Stack Web Developer based in Denver, CO, with a passion for building 
            elegant, user-centered web applications.  
          </p>
          <p className='lead'>
            I specialize in front-end and back-end development using technologies like 
            HTML, CSS, JavaScript, React, Node.js, and various frameworks including Express. 
            I’m experienced with relational and non-relational databases (MySQL, PostgreSQL, 
            MongoDB), Git version control, and have a working knowledge of RESTful APIs, 
            web architecture, and cloud platforms like AWS and Google Cloud.
          </p>
          <p className='lead'>
            I have a Full-Stack Coding and Web Development certificate from MITxPro, where 
            I deepened my knowledge of software architecture, testing, and modern development 
            workflows.
          </p>
          <p className='lead'>
            I’m excited to continue growing as a developer and to contribute to teams that value 
            curiosity, collaboration, and clean, impactful code. 
          </p>
          <p className='lead'>Let’s connect!</p>
          
          <h4 className="mt-4 mb-3">My Skills</h4>
          <div className="skills-container">
            <span className="skill-badge">React.js</span>
            <span className="skill-badge">Next.js</span>
            <span className="skill-badge">JavaScript</span>
            <span className="skill-badge">HTML5 & CSS3</span>
            <span className="skill-badge">Bootstrap</span>
            <span className="skill-badge">Node.js</span>
            <span className="skill-badge">AWS</span>
            <span className="skill-badge">Google Cloud</span>
            <span className="skill-badge">Git/GitHub</span>
            <span className="skill-badge">Docker/DockerImages</span>
            <span className="skill-badge">Vercel</span>
            <span className="skill-badge">Relational & NonRelational Databases</span>
            <span className="skill-badge">RESTful APIs</span>
            <span className="skill-badge">Express</span>
            <span className="skill-badge">Low-latency Systems</span>
            <span className="skill-badge">Scalable Architectures</span>
            <span className="skill-badge">Responsive Design</span>
          </div>
          
          <h4 className="mt-4 mb-3">My Story</h4>
          <p>
            My journey into tech comes after more than a decade as a professional dancer 
            and educator, where I honed a strong foundation in creative problem-solving, 
            discipline, and adaptability—traits that now drive my success as a developer.
            My background in dance and education taught me how to break down complex ideas, 
            iterate quickly based on feedback, and collaborate seamlessly in high-pressure 
            environments. Whether I’m choreographing a routine or debugging code, I thrive 
            in the details which brings a creative, user-focused approach to everything I build.
            Since then, I've worked on numerous projects,
            continuously learning and adapting to new technologies. I believe in writing
            clean, maintainable code and creating experiences that users love.
          </p>
          
          <p>
            When I'm not coding, you can find me exploring our amazing Rocky Mountains, trying a
            new restuarant, or enjoying a good cup of coffee while reading about
            the latest trends in web development.
          </p>
        </div>
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="content-section">
      <div className="container">
        <h2 className="mb-4">Contact Me</h2>
        <div className="row">
          <div className="col-md-6">
            <div className="contact-card">
              <h3>Get In Touch</h3>
              <p>
                I'd love to hear from you! Whether you have a question, want to collaborate,
                or just want to say hi, feel free to reach out.
              </p>
              
              <h5 className="mt-4">Connect With Me</h5>
              <p>
                <strong>Email:</strong> powersk193@gmail.com.com<br />
                <strong>LinkedIn:</strong> <a href='https://www.linkedin.com/in/kaitlynpowers/'>linkedin.com/in/kaitlynpowers</a><br />
                <strong>GitHub:</strong> <a href='https://github.com/powers-k'>github.com/powers-k</a>
              </p>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="contact-card">
              <h3>Send a Message</h3>
              <div className="contact-form">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                <textarea
                  name="message"
                  className="form-control"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                ></textarea>
                <button onClick={handleSubmit} className="btn btn-primary">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <style>{styles}</style>
      
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <a className="navbar-brand" href="#" onClick={() => setCurrentPage('home')}>
            My Portfolio
          </a>
          <div className="navbar-nav ml-auto">
            <a
              className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              href="#"
              onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}
            >
              Home
            </a>
            <a
              className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
              href="#"
              onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}
            >
              About
            </a>
            <a
              className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
              href="#"
              onClick={(e) => { e.preventDefault(); setCurrentPage('contact'); }}
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      <main>
        {currentPage === 'home' && renderHome()}
        {currentPage === 'about' && renderAbout()}
        {currentPage === 'contact' && renderContact()}
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 My Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}