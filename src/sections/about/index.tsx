import SectionTitle from '../../components/ui/SectionTitle';
import { useContent } from '../../data/content';
import { useUi } from '../../i18n/ui';

export default function About() {
  const ui = useUi();
  const { about } = useContent();
  return (
    <div id="about" className="flex flex-col" data-reveal>
      <SectionTitle title={ui.about} />
      <span className="flex flex-col gap-1 hover-container">
        {about.map((paragraph) => (
          <p key={paragraph} className="hover-wrapper text-justify">
            {paragraph}
          </p>
        ))}
      </span>
    </div>
  );
}
