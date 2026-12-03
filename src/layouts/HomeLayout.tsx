import Paper from '../components/layouts/Paper';
import DownloadCV from '../components/ui/DownloadCV';
import LangSwitch from '../components/ui/LangSwitch';
import SectionNav from '../components/ui/SectionNav';
import { useReveal } from '../hooks/useReveal';
import { useLang } from '../i18n/lang';
import About from '../sections/about';
import Education from '../sections/education';
import Header from '../sections/header';
import JapaneseResume from '../sections/japanese';
import Projects from '../sections/projects';
import Skills from '../sections/skills';
import WorkExperiences from '../sections/workExperiences';

export default function HomeLayout() {
  const { lang } = useLang();
  useReveal([lang === 'ja']);

  return (
    <div className="flex flex-col">
      <LangSwitch />
      {lang === 'ja' ? (
        <JapaneseResume />
      ) : (
        <>
          <SectionNav />
          <Paper>
            <div className="flex flex-col gap-10">
              <Header />
              <About />
              <WorkExperiences />
              <Projects />
              <Skills />
              <Education />
            </div>
          </Paper>
          <DownloadCV />
        </>
      )}
    </div>
  );
}
