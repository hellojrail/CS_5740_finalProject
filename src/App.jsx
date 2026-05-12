import { useEffect, useMemo, useState } from 'react';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import QuoteCard from './components/QuoteCard.jsx';
import Resume from './components/Resume.jsx';
import Contact from './components/Contact.jsx';
import aboutData from './data/about.json';
import skillsData from './data/skills.json';
import resumeData from './data/resume.json';

function App() {
  const [theme, setTheme] = useState('light');
  const [visitorName, setVisitorName] = useState('Visitor');
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      const currentHash = window.location.hash.replace('#', '');
      if (currentHash) {
        setActiveSection(currentHash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    let timeMessage = 'Welcome';

    if (hour < 12) {
      timeMessage = 'Good morning';
    } else if (hour < 18) {
      timeMessage = 'Good afternoon';
    } else {
      timeMessage = 'Good evening';
    }

    return `${timeMessage}, ${visitorName}! Welcome to my ePortfolio.`;
  }, [visitorName]);

  const navItems = [
    { id: 'about', label: 'About Me' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact Me' },
  ];

  return (
    <>
      <header>
        <section className="site-header">
          <section className="title-area">
            <h1>{aboutData.title}</h1>
            <p id="greeting">{greeting}</p>
          </section>

          <nav aria-label="Main navigation">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeSection === item.id ? 'active' : ''}
                    onClick={() => setActiveSection(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            id="theme-toggle"
            type="button"
            onClick={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
        </section>
      </header>

      <main>
        <About data={aboutData} />
        <QuoteCard />
        <Skills
          skills={skillsData.skills}
          technicalStrengths={skillsData.technicalStrengths}
          professionalStrengths={skillsData.professionalStrengths}
        />
        <Projects
          intro="These project cards are loaded dynamically from MongoDB through the Express backend route /api/projects."
        />
        <Resume overview={resumeData.overview} keyStrengths={resumeData.keyStrengths} entries={resumeData.entries} />
        <Contact onSuccessfulSubmit={setVisitorName} />
      </main>

      <footer>
        <p>&copy; 2026 Jerel's ePortfolio</p>
      </footer>
    </>
  );
}

export default App;
