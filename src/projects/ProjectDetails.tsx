import { X, ExternalLink } from 'lucide-react';
import type { ProjectEntry } from './projectData';

interface ProjectDetailsProps {
  project: ProjectEntry | null;
  onClose: () => void;
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  if (!project) return null;

  return (
    <div className="project-modal-backdrop" onClick={onClose}>
      <div
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={20} />
        </button>

        <div className="modal-eyebrow">
          {project.number} · {project.environmentName} · {project.status}
        </div>
        <h2 id="project-modal-title" className="modal-title">
          {project.title}
        </h2>
        <p className="modal-description">{project.description}</p>

        <div className="modal-tags">
          {project.techStack.map((tech) => (
            <span key={tech} className="modal-tag">
              {tech}
            </span>
          ))}
        </div>

        {(project.githubUrl || project.demoUrl) && (
          <div className="modal-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="modal-link"
              >
                GitHub <ExternalLink size={14} />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="modal-link"
              >
                Live Demo <ExternalLink size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
