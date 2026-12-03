import Project from '../../components/layouts/Project';
import SectionTitle from '../../components/ui/SectionTitle';
import { useContent } from '../../data/content';
import { useUi } from '../../i18n/ui';
import AiLab from '../aiLab';

// The first project leads, the AI product work follows as the second entry,
// then everything else.
export default function Projects() {
  const ui = useUi();
  const [lead, ...rest] = useContent().projects;

  return (
    <section id="projects" className="flex flex-col gap-2">
      <SectionTitle title={ui.projects} />
      <div className="hover-container flex flex-col gap-4">
        <div className="hover-wrapper text-justify">
          <Project project={lead} />
        </div>
        <AiLab />
        {rest.map((project) => (
          <div key={project.id} className="hover-wrapper text-justify">
            <Project project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
