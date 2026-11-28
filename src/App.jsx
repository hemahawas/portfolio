import { useEffect, useRef, useState } from 'react';
import { isSupabaseConfigured, supabase, PORTFOLIO_BUCKET, PORTFOLIO_FILE } from './lib/supabase';
import './App.css';

const REFRESH_INTERVAL_MS = 30_000;

function App() {
  const [html, setHtml] = useState('');
  const [status, setStatus] = useState('loading');
  const iframeRef = useRef(null);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setStatus('not-configured');
      return undefined;
    }
    let cancelled = false;
    async function loadPortfolio() {
      try {
        const { data } = supabase.storage.from(PORTFOLIO_BUCKET).getPublicUrl(PORTFOLIO_FILE);
        const url = new URL(data.publicUrl);
        url.searchParams.set('v', Date.now().toString());
        const response = await fetch(url, { cache: 'no-store' });
        if (!response.ok) throw new Error(`Portfolio HTML request failed (${response.status})`);
        const content = await response.text();
        if (!content.trim()) throw new Error('The portfolio HTML file is empty.');
        if (!cancelled) {
          setHtml(content);
          setStatus('ready');
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) setStatus((current) => current === 'ready' ? current : 'error');
      }
    }
    loadPortfolio();
    const intervalId = window.setInterval(loadPortfolio, REFRESH_INTERVAL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, []);

  function handleFrameLoad() {
    const frame = iframeRef.current;
    const doc = frame?.contentDocument;
    if (!frame || !doc) return;

    const updateHeight = () => {
      const height = Math.max(doc.documentElement?.scrollHeight || 0, doc.body?.scrollHeight || 0);
      if (height > 0) frame.style.height = `${height}px`;
    };
    updateHeight();

    // Make section navigation scroll the outer page, not an iframe viewport.
    doc.addEventListener('click', (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const id = decodeURIComponent(anchor.getAttribute('href').slice(1));
      const target = doc.getElementById(id);
      if (!target) return;
      event.preventDefault();
      const top = frame.getBoundingClientRect().top + window.scrollY + target.getBoundingClientRect().top;
      window.scrollTo({ top: Math.max(0, top - 88), behavior: 'smooth' });
      history.replaceState(null, '', `#${id}`);
    });

    if (window.ResizeObserver) {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(doc.documentElement);
      if (doc.body) observer.observe(doc.body);
    }
    // Recalculate after images/fonts have loaded.
    doc.querySelectorAll('img').forEach((img) => {
      if (!img.complete) img.addEventListener('load', updateHeight, { once: true });
    });
    window.setTimeout(updateHeight, 250);
    window.setTimeout(updateHeight, 1000);
  }

  return (
    <main className="shell">
      <section className="content" aria-live="polite">
        {status === 'loading' && <div className="state-card"><span className="spinner" /><p>Loading portfolio…</p></div>}
        {status === 'not-configured' && <div className="state-card"><p className="eyebrow">SETUP REQUIRED</p><h1>Almost there.</h1><p>Add your Supabase environment variables to load the portfolio content.</p></div>}
        {status === 'error' && <div className="state-card"><p className="eyebrow">CONNECTION ISSUE</p><h1>Couldn't load the portfolio.</h1><p>Check the Supabase Storage file and connection, then try again.</p></div>}
        {status === 'ready' && <div className="portfolio-frame"><iframe ref={iframeRef} title="Portfolio content" srcDoc={html} sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" onLoad={handleFrameLoad} loading="eager" /></div>}
      </section>
    </main>
  );
}
export default App;