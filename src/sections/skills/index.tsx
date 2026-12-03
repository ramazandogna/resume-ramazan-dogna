import Badge from '../../components/ui/Badge';
import SectionTitle from '../../components/ui/SectionTitle';
import { skillsData } from '../../data/data';
import { useUi } from '../../i18n/ui';

export default function Skills() {
  const ui = useUi();
  return (
    <section id="skills" className="flex flex-col gap-2">
      <SectionTitle title={ui.skills} />
      <div className="badge-container flex flex-wrap gap-1.5" data-reveal>
        {skillsData.map((skill, index) => (
          <span key={index} className="badge">
            <Badge variant={skill.variant} size={skill.size}>
              {skill.name}
            </Badge>
          </span>
        ))}
      </div>
    </section>
  );
}
