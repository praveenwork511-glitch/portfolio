import { journeyChapters } from '../data/journey';
import { scrollToChapter } from '../animations/scrollController';

interface ProgressBarProps {
  progress: number;
  activeChapter: number;
}

export function ProgressBar({ progress, activeChapter }: ProgressBarProps) {
  return (
    <aside className="progress-rail" aria-label="Journey progress">
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ height: `${Math.round(progress * 100)}%` }}
        />
      </div>
      <div className="progress-dots">
        {journeyChapters.map((chapter, idx) => (
          <button
            key={chapter.number}
            type="button"
            className={`progress-dot ${idx === activeChapter ? 'active' : ''}`}
            onClick={() => scrollToChapter(idx)}
            title={`${chapter.number}. ${chapter.title}`}
            aria-label={`Jump to ${chapter.title}`}
          >
            <span className="dot-label">
              {chapter.number}. {chapter.title}
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}
