import { Component, type ReactNode, useState, useCallback, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navigation } from './components/Navigation';
import { IntroScene } from './scenes/IntroScene';
import { ProjectDetails } from './projects/ProjectDetails';
import { FreelanceModal } from './components/FreelanceModal';
import { projects, type ProjectEntry } from './projects/projectData';
import { profile } from './data/profile';
import { skillGroups } from './data/skills';

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return <div className="webgl-fallback" aria-hidden="true" />;
    }
    return this.props.children;
  }
}

const blogPosts = [
  {
    id: 'mape-k-networks',
    number: '01',
    date: 'Dec 2026',
    readTime: '6 min read',
    tags: ['Systems & AI', 'MAPE-K'],
    title: 'Designing Self-Healing Computer Networks with MAPE-K',
    excerpt:
      'How autonomous monitor-analyze-plan-execute loops detect link failures and reroute traffic in real time.',
  },
  {
    id: 'quantum-ml-notes',
    number: '02',
    date: 'Nov 2026',
    readTime: '8 min read',
    tags: ['Quantum ML', 'Qiskit'],
    title: 'Quantum vs. Classical ML for Medical Classification',
    excerpt:
      'Comparing QSVM and QNN feature maps against classical baselines using Qiskit.',
  },
  {
    id: 'interactive-3d-web',
    number: '03',
    date: 'Oct 2026',
    readTime: '5 min read',
    tags: ['Frontend & 3D', 'Three.js'],
    title: 'Building Lightweight 3D Web Experiences with React Three Fiber',
    excerpt:
      'Balancing WebGL aesthetics, smooth camera controls, and clean typography for production.',
  },
];

export function App() {
  const [, setLoaded] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);
  const [freelanceOpen, setFreelanceOpen] = useState(false);
  const [dispatchEmail, setDispatchEmail] = useState('');
  const [dispatchStatus, setDispatchStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <LoadingScreen onComplete={handleLoadComplete} />
      <CustomCursor />
      <Navigation />

      <div className="canvas-container">
        {webglSupported ? (
          <WebGLErrorBoundary>
            <Canvas camera={{ position: [0, 0, 6.2], fov: 50 }} dpr={[1, 2]}>
              <IntroScene />
            </Canvas>
          </WebGLErrorBoundary>
        ) : (
          <div className="webgl-fallback" aria-hidden="true" />
        )}
      </div>

      <main className="site-container">
        {/* 01. Hero (Left) */}
        <section id="hero" className="story-section align-left">
          <div className="section-content">
            <div className="aether-pill-badge">
              <span className="aether-pill-dot" />
              SPATIAL DESIGN &amp; ENGINEERING
            </div>
            <h1 className="hero-heading">
              Build worlds that move when people scroll
            </h1>
            <p className="section-lead">{profile.openingSubtitle}</p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="primary-btn"
                onClick={() => scrollTo('projects')}
              >
                Explore Projects →
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setFreelanceOpen(true)}
              >
                Hire as a Freelancer
              </button>
            </div>
          </div>
        </section>

        {/* 02. About (Right) */}
        <section id="about" className="story-section align-right">
          <div className="section-content">
            <span className="section-eyebrow">01 / THE APPROACH</span>
            <h2>Good systems. Better conversations.</h2>
            <p className="section-lead">
              I&apos;m Praveen, a software engineer focused on what happens behind the
              interface—APIs, AI/ML pipelines, and interactive 3D systems that feel
              reliable and effortless.
            </p>
            <div className="code-snippet">
              <span className="code-comment">// the short version</span>
              <code>while (curious) {'{'} build(); share(); {'}'}</code>
            </div>
          </div>
        </section>

        {/* 03. Skills (Left) */}
        <section id="skills" className="story-section align-left">
          <div className="section-content wide">
            <span className="section-eyebrow">02 / TECHNICAL STACK</span>
            <h2>Skills &amp; Technologies</h2>
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div key={group.category} className="skill-card">
                  <h3>{group.category}</h3>
                  <div className="skill-pills">
                    {group.items.map((item) => (
                      <span key={item} className="skill-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04. Projects (Right) */}
        <section id="projects" className="story-section align-right">
          <div className="section-content wide">
            <span className="section-eyebrow">03 / PORTFOLIO</span>
            <h2>Featured Projects</h2>
            <div className="projects-grid">
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="project-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="project-card-top">
                    <span className="project-mini-num">
                      {project.number} · {project.environmentName}
                    </span>
                    <span className="project-status-pill">{project.status}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="skill-pills">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="skill-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 05. Writing (Left) */}
        <section id="writing" className="story-section align-left">
          <div className="section-content wide">
            <span className="section-eyebrow">04 / FIELD NOTES</span>
            <h2>Thinking out loud.</h2>
            <div className="field-notes-list">
              {blogPosts.map((post) => (
                <article key={post.id} className="field-note-row">
                  <div className="note-num">{post.number}</div>
                  <div className="note-body">
                    <div className="note-tags">
                      {post.tags.map((tag) => (
                        <span key={tag} className="note-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>
                  <div className="note-meta">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 06. Contact (Right) */}
        <section id="contact" className="story-section align-right">
          <div className="section-content">
            <span className="section-eyebrow">05 / GET IN TOUCH</span>
            <h2>A little signal. None of the noise.</h2>
            <p className="section-lead">
              Open to software engineering roles, AI/ML collaborations, and full-stack builds.
            </p>
            <form
              className="dispatch-form"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!dispatchEmail) return;
                setDispatchStatus('sending');
                try {
                  const res = await fetch('https://formsubmit.co/ajax/praveenwork511@gmail.com', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      Accept: 'application/json',
                    },
                    body: JSON.stringify({
                      _subject: 'New Portfolio Contact / Dispatch Signup',
                      email: dispatchEmail,
                    }),
                  });
                  if (!res.ok) throw new Error('Failed');
                  setDispatchStatus('sent');
                  setDispatchEmail('');
                } catch {
                  setDispatchStatus('error');
                }
              }}
            >
              <span className="dispatch-prompt">&gt;</span>
              <input
                type="email"
                required
                value={dispatchEmail}
                onChange={(e) => setDispatchEmail(e.target.value)}
                placeholder="you@domain.com"
                aria-label="Your email address"
                className="dispatch-input"
              />
              <button
                type="submit"
                className="primary-btn"
                disabled={dispatchStatus === 'sending'}
              >
                {dispatchStatus === 'sending'
                  ? 'Sending...'
                  : dispatchStatus === 'sent'
                    ? 'Sent ✓'
                    : 'Count me in ↗'}
              </button>
            </form>
            {dispatchStatus === 'sent' && (
              <p className="dispatch-feedback">Thanks! Your email was sent to Praveen.</p>
            )}
            {dispatchStatus === 'error' && (
              <p className="form-error-text">
                Could not send right now. Please email praveenwork511@gmail.com.
              </p>
            )}
          </div>
        </section>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with React, TypeScript &amp; Three.js</span>
        </footer>
      </main>

      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <FreelanceModal
        isOpen={freelanceOpen}
        onClose={() => setFreelanceOpen(false)}
      />
    </>
  );
}

export default App;
