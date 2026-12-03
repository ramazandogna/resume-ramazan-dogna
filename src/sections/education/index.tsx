import SectionTitle from '../../components/ui/SectionTitle';
import { useContent } from '../../data/content';

export default function Education() {
  const { education: educationData } = useContent();
  return (
    <section id="education" className="flex flex-col gap-2">
      <SectionTitle title={educationData.title} />
      <ul className="bullet-list hover-container flex flex-col gap-2" data-reveal>
        {educationData.items.map((item, index) => (
          <li key={index} className="hover-wrapper text-justify">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
