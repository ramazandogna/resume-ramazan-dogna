import Experience from '../../components/layouts/Experience';
import { useContent } from '../../data/content';
import { useUi } from '../../i18n/ui';
import SectionTitle from '../../components/ui/SectionTitle';

export default function WorkExperiences() {
  const ui = useUi();
  const { experience: experienceData } = useContent();
  return (
    <section id="work" className="flex flex-col gap-2">
      <SectionTitle title={ui.work} />
      {/* Data is newest-first (as in the PDF CV); the page reads as a timeline,
          oldest at the top, the current role at the end. */}
      <ol className="timeline hover-container flex flex-col gap-4 text-justify">
        {/* key = companyLink + index: the same in every language, so switching
            language updates the cards instead of remounting them */}
        {[...experienceData].reverse().map((experience, i) => (
          <li
            key={`${experience.companyLink}-${i}`}
            id={`work-${i}`}
            className="timeline__item hover-wrapper"
          >
            <Experience experience={experience} />
          </li>
        ))}
      </ol>
    </section>
  );
}
