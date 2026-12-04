import { useState } from 'react';
import Badge from '../../ui/Badge';
import Lightbox from '../../ui/Lightbox';
import Screenshot from '../../ui/Screenshot';
import type { Project as ProjectType } from '../../../data/data';
import { useUi } from '../../../i18n/ui';

/** Small ↗ that marks a link as leaving the page. */
export function ExternalIcon() {
  return (
    <svg className="ext-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

interface ProjectProps {
  project: ProjectType;
}

export default function Project({ project }: ProjectProps) {
  const ui = useUi();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-2" data-reveal>
      {project.image && (
        <Screenshot
          src={project.image}
          placeholder={project.imageBlur}
          alt={project.title}
          onOpen={() => setOpen(true)}
        />
      )}
      {open && project.image && (
        <Lightbox src={project.image} alt={project.title} onClose={() => setOpen(false)} />
      )}
      <h3>{project.title}</h3>
      <div className="sub-hover-container flex flex-col gap-1">
        <p className="sub-hover">{project.description}</p>
        <span className="project-links">
          {project.linkUrl ? (
            <a
              className="project-link project-link--primary"
              href={project.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.linkText}
              <ExternalIcon />
            </a>
          ) : (
            <span className="text-13px text-[var(--muted)]">{ui.noPublicLink}</span>
          )}
          {project.demoUrl && (
            <a
              className="project-link"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.demoText}
              <ExternalIcon />
            </a>
          )}
        </span>
      </div>
      <div className="badge-container flex flex-wrap gap-1.5">
        {project.technologies.map((tech, index) => (
          <span key={index} className="badge">
            <Badge variant={tech.variant} size="small">
              {tech.name}
            </Badge>
          </span>
        ))}
      </div>
    </div>
  );
}
