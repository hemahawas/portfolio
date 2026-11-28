import { useEffect } from 'react';
import './App.css';
import profileImage from './assets/profile.webp';
import zidoWorldImage from './assets/zido-world.webp';
import qudwatyImage from './assets/qudwaty.webp';
import shoryanImage from './assets/shoryan.webp';
import chatAppImage from './assets/chat-app.webp';

const projects = [
  { image: zidoWorldImage, badge: 'Education · Kids', name: 'Zido World', description: 'Educational kids app with child-focused content and parent monitoring. Worked mainly on the parent side, custom animations, HTML integration, and WebView lifecycle improvements.', links: [['Android', 'https://play.google.com/store/apps/details?id=com.zidoworld.kids'], ['Web', 'https://kids.zidoworld.com/'], ['iOS', 'https://apps.apple.com/eg/app/%D8%B9%D8%A7%D9%84%D9%85-%D8%B2%D9%8A%D8%AF%D9%88-zidoworld/id1671489999'], ['Demo video', 'https://youtu.be/rNp0_JWmsus']] },
  { image: qudwatyImage, badge: 'Education', name: 'Qudwaty', description: 'An educational app exploring the biography of Prophet Mohamed. Refactored legacy structures, added global font scaling, media experiences, quizzes, and reward features.', links: [['Android', 'https://play.google.com/store/apps/details?id=net.qudwaty.app'], ['Web', 'https://kids.qudwaty.com'], ['Demo video', 'https://youtu.be/EFEI4SWX1Tg']] },
  { image: shoryanImage, badge: 'Healthcare', name: 'Shoryan', description: 'Blood donation management platform. Built the Flutter web experience from initial setup to production and collaborated with backend developers and QA.', links: [['Android', 'https://play.google.com/store/apps/details?id=com.mobidevlabs.shorian_donor_mobile1'], ['Web', 'https://web.shoryan.org'], ['Demo video', 'https://youtu.be/UdMsefJfYLo']] },
  { image: chatAppImage, badge: 'Personal project', name: 'Chat App', description: 'Realtime messaging app with authentication, group chats, search, Firebase services, REST APIs, MVVM, and dependency injection.', links: [['GitHub', 'https://github.com/hemahawas/chat_app'], ['Demo', 'https://youtube.com/shorts/9pb55X8qqiQ?feature=share']] },
  { icon: '✍️', badge: 'Flutter', name: 'Quotes App', description: 'Inspirational quotes app using Dart, GetIt, Clean Architecture, API integration, Shared Preferences, and localization.', links: [['GitHub', 'https://github.com/hemahawas/quotes'], ['Demo', 'https://drive.google.com/file/d/11Crjpo3IrVgtQaaffCWuHot_uX-utP6s/view?usp=drive_link']] },
  { icon: '🤖', badge: 'AI · Python', name: 'Gobblet AI', description: 'Designed an AI opponent for the Gobblet game and implemented a graphical interface for interactive gameplay.', links: [['GitHub', 'https://github.com/Zelmoghazy/Gobblet']] },
  { icon: '🗜️', badge: 'C++ · Algorithms', name: 'XML Compressor', description: 'Implemented XML file compression and decompression using Huffman coding.', links: [['GitHub', 'https://github.com/hemahawas/XML_Compressor']] },
  { icon: '🧩', badge: 'Java · Algorithms', name: 'Puzzle Solver', description: 'Developed an 8-puzzle game and applied the A* search algorithm to solve it.', links: [['Source', 'https://github.com/hemahawas/Algorithms_Part_1_Submissions/tree/master/Week_4/src']] },
];
const skillGroups = [
  ['Mobile & Frameworks', ['Flutter', 'Dart', 'Flutter Web', 'Responsive UI', 'BLoC', 'GetX', 'Dependency Injection', 'Media Integration']],
  ['Backend & Services', ['REST APIs', 'Firebase', 'Local Storage', 'Async Programming', 'Postman', 'Database']],
  ['Engineering', ['Clean Architecture', 'OOP', 'SOLID', 'Design Patterns', 'MVVM', 'MVC', 'Data Structures', 'Algorithms']],
  ['Languages', ['Dart', 'Java', 'C', 'C++', 'Python']],
  ['Tools & Workflow', ['Claude Code', 'Cursor', 'VS Code', 'CodeMagic', 'Jira', 'Slack', 'Git', 'GitHub', 'GitLab', 'Bitbucket', 'CI/CD']],
  ['Strengths', ['Problem Solving', 'Teamwork', 'Fast Learning', 'Adaptability', 'Independent Work', 'AI-assisted Engineering']],
];
const reveal = 'reveal';
const LinkList = ({ links }) => <div className="links">{links.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>)}</div>;

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-head reveal"><small>{eyebrow}</small><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px 120px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return <div className="portfolio">
    <header><div className="wrap nav"><a className="brand" href="#home">IR<span>.</span></a><nav aria-label="Main navigation"><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#education">Education</a><a className="nav-cta" href="#contact">Let's connect ↗</a></nav></div></header>
    <main className="wrap">
      <section className="hero" id="home">
        <div className="hero-copy reveal"><div className="eyebrow"><span className="dot"/>Flutter Developer · Giza, Egypt</div><h1>Building apps<br/>with <span className="gradient">purpose.</span></h1><p>I'm Ibraheem Rizk — a Flutter developer with 1.5 years of hands-on experience building, scaling, and deploying cross-platform mobile and web apps. I combine thoughtful UI, solid engineering, and AI-assisted development to ship useful products.</p><div className="actions"><a className="btn primary" href="#projects">Explore my work ↓</a><a className="btn secondary" href="mailto:ibraheem.rizk3@gmail.com">Get in touch ↗</a></div></div>
        <div className="hero-visual reveal"><div className="photo-ring"/><div className="orbit"/><div className="orbit two"/><img className="profile-photo" src={profileImage} alt="Ibraheem Rizk" loading="eager" fetchPriority="high" decoding="async" /><div className="floating-tag tag-one">Flutter · Dart</div><div className="floating-tag tag-two">Mobile + Web ✦</div></div>
      </section>
      <section id="experience"><SectionHeading eyebrow="Journey so far" title="Experience & training"/><div className="card reveal"><div className="timeline">
        <div className="timeline-item"><h3>Flutter Developer · MD-Labs</h3><div className="meta">August 2025 – Present · Intern → Full-time</div><p>Software house specializing in mobile and web applications, custom software solutions, and technology consulting.</p><ul><li>Contributed to Zido World, Qudwaty, and Shoryan.</li><li>Worked with AI-assisted coding tools while maintaining code quality and engineering practices.</li><li>Built custom Flutter animations, worked with HTML scripts, and addressed platform-specific WebView lifecycle concerns.</li><li>Refactored legacy code and delivered features for production applications.</li></ul><a className="inline-link" href="https://www.linkedin.com/company/mdlabs" target="_blank" rel="noopener noreferrer">Company ↗</a></div>
        <div className="timeline-item"><h3>Mentor Academy · Chat App Training</h3><div className="meta">September 2024 – April 2025</div><p>Mentored online software training covering architecture, Git/GitHub, responsive design, and Firebase. Built a chat app with realtime messaging, group chat, search, authentication, MVVM, and dependency injection.</p><LinkList links={[['Project repository', 'https://github.com/hemahawas/chat_app']]}/></div>
      </div></div></section>
      <section id="projects"><SectionHeading eyebrow="Selected work" title="Projects I've contributed to" description="Production applications, personal projects, and experiments where I turn ideas into real experiences."/><div className="grid projects">{projects.map(project=><article className="card reveal" key={project.name}><div className="card-top">{project.image ? <img className="project-cover" src={project.image} alt={`${project.name} project preview`} loading="lazy" decoding="async" /> : <div className="project-icon">{project.icon}</div>}<span className="badge">{project.badge}</span></div><h3>{project.name}</h3><p>{project.description}</p><LinkList links={project.links}/></article>)}</div></section>
      <section id="skills"><SectionHeading eyebrow="My toolkit" title="Skills & technologies" description="Tools and concepts I use to develop, debug, and deliver applications."/><div className="grid skills-grid">{skillGroups.map(([title,items])=><div className="card skill-card reveal" key={title}><h3>{title}</h3><div className="chips">{items.map(item=><span className="chip" key={item}>{item}</span>)}</div></div>)}</div></section>
      <section id="education"><SectionHeading eyebrow="Academic background" title="Education & certificates"/><div className="grid training-grid"><div className="card reveal"><div className="project-icon">🎓</div><h3>Bachelor's degree · Computer & Systems Engineering</h3><p>Ain Shams University, Faculty of Engineering</p><div className="meta">2019 – 2024 · Cumulative grade: Very Good</div></div><div className="card reveal"><div className="project-icon">📜</div><h3>Courses & certificates</h3><p>Flutter & Dart Development · Flutter Clean Architecture 3 · Mastering Responsive and Adaptive UI</p><LinkList links={[['Flutter & Dart certificate','https://udemy-certificate.s3.amazonaws.com/image/UC-01eaaf21-745c-4152-89e4-c9f6af1d4f77.jpg'],['Clean Architecture','https://udemy-certificate.s3.amazonaws.com/image/UC-eb747e52-a65e-4256-8a91-7206c6149323.jpg'],['Responsive UI','https://udemy-certificate.s3.amazonaws.com/image/UC-258ea8bc-f725-42f0-b7d1-e04b7e1c0ae8.jpg']]}/></div></div><div className="grid training-grid extra-info"><div className="card reveal"><h3>Other details</h3><p><strong>Languages:</strong> Arabic (Native), English (Very Good)</p><p><strong>Location:</strong> Giza, Egypt</p></div><div className="card reveal"><h3>Learning & mindset</h3><p>Self-driven learning, adaptable, collaborative, and focused on solving problems while continuously improving software engineering skills.</p></div></div></section>
      <section id="contact"><div className="contact-box reveal"><div><div className="eyebrow">Open to opportunities</div><h2>Let's build something.</h2><p>Have a project, opportunity, or just want to connect? Reach out.</p></div><div className="contact-links"><a className="btn primary" href="mailto:ibraheem.rizk3@gmail.com">Email me ↗</a><a className="btn secondary" href="https://www.linkedin.com/in/ibraheem-rizk-hawas" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a className="btn secondary" href="https://github.com/hemahawas" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a className="btn secondary" href="tel:+201154508387">Call ↗</a></div></div></section>
    </main><footer className="wrap"><span>© {new Date().getFullYear()} Ibraheem Rizk Abd-Eltawab</span><span>Designed & built with care · Flutter Developer</span></footer>
  </div>;
}
