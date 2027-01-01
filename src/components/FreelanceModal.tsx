import { useState } from 'react';
import { X } from 'lucide-react';

interface FreelanceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FreelanceModal({ isOpen, onClose }: FreelanceModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Full-Stack Web App');
  const [details, setDetails] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');

    try {
      const res = await fetch('https://formsubmit.co/ajax/praveenwork511@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Freelance Inquiry: ${service} — from ${name || 'Client'}`,
          name,
          email,
          service,
          details,
        }),
      });

      if (!res.ok) throw new Error('Failed to send');
      setSubmitted(true);
    } catch {
      setError('Could not send right now. Please email praveenwork511@gmail.com directly.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="project-modal-backdrop" onClick={onClose}>
      <div
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="freelance-modal-title"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close freelance inquiry"
        >
          <X size={20} />
        </button>

        <div className="modal-eyebrow">FREELANCE &amp; CUSTOM WORK</div>
        <h2 id="freelance-modal-title" className="modal-title">
          Tell me what you need built
        </h2>

        {submitted ? (
          <p className="modal-description">
            Your project brief has been sent directly to Praveen. I&apos;ll get back to you
            shortly!
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="freelance-form">
            <input
              type="text"
              required
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="freelance-input"
            />
            <input
              type="email"
              required
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="freelance-input"
            />
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="freelance-input"
              aria-label="Project Type"
            >
              <option value="Full-Stack Web App">Full-Stack Web App</option>
              <option value="AI / ML / Automation">AI / ML / Automation</option>
              <option value="Interactive 3D Website">Interactive 3D Website</option>
              <option value="Custom Software / Other">Custom Software / Other</option>
            </select>
            <textarea
              required
              rows={4}
              placeholder="Describe your project, goals, or timeline..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="freelance-input"
            />
            {error && <p className="form-error-text">{error}</p>}
            <button type="submit" className="contact-btn primary" disabled={sending}>
              {sending ? 'Sending...' : 'Send Work Inquiry ↗'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
