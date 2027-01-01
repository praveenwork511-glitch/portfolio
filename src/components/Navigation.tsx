import { useEffect, useState } from 'react';
import { Box } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Contact' },
];

export function Navigation() {
  const [activeId, setActiveId] = useState('hero');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setProgress(pct);

      let current = 'hero';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="aether-nav-wrap">
      <div className="aether-nav">
        <button
          type="button"
          className="aether-brand"
          onClick={() => scrollToSection('hero')}
        >
          <Box size={18} className="aether-brand-icon" />
          <span>praveen p</span>
        </button>

        <nav className="aether-nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`aether-nav-link ${activeId === item.id ? 'active' : ''}`}
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <a
          href="#contact"
          className="aether-nav-cta"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('contact');
          }}
        >
          Hire Me →
        </a>
      </div>
      <div className="nav-progress-track" aria-hidden="true">
        <div
          className="nav-progress-line"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
