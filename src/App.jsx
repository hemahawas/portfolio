import { useEffect, useRef } from 'react';
import portfolioHtml from './portfolio.html?raw';
import './App.css';

const styleMatch = portfolioHtml.match(/<style[^>]*>([\\s\\S]*?)<\\/style>/i);
const bodyMatch = portfolioHtml.match(/<body[^>]*>([\\s\\S]*?)<\\/body>/i);
const portfolioStyles = styleMatch?.[1] ?? '';
const portfolioMarkup = (bodyMatch?.[1] ?? portfolioHtml).replace(/<script[^>]*>[\\s\\S]*?<\\/script>/gi, '');

export default function App() {
  const contentRef = useRef(null);

  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;

    const year = root.querySelector('#year');
    if (year) year.textContent = String(new Date().getFullYear());

    const revealItems = root.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{portfolioStyles}</style>
      <div className="portfolio-content" ref={contentRef} dangerouslySetInnerHTML={{ __html: portfolioMarkup }} />
    </>
  );
}
