import {
  aboutData,
  aiProjectsData,
  educationData,
  experienceData,
  projectsData,
  type Project
} from './data';
import { tr } from './tr';
import { useLang } from '../i18n/lang';

type ProjectText = Pick<Project, 'title' | 'description'> &
  Partial<Pick<Project, 'linkText' | 'demoText'>>;

// Text-only overrides for a language. Links, images and badges stay in data.ts
// so a project has one source of truth; experience entries match by index.
export interface Translation {
  about: string[];
  experience: { company: string; date: string; title: string; responsibilities: string[] }[];
  projects: Record<string, ProjectText>;
  education: { title: string; items: string[] };
}

function localizeProjects(list: Project[], t?: Translation): Project[] {
  return t ? list.map((p) => ({ ...p, ...t.projects[p.id] })) : list;
}

export function useContent() {
  return getContent(useLang().lang === 'tr' ? 'tr' : 'en');
}

function getContent(lang: 'en' | 'tr') {
  const t = lang === 'tr' ? tr : undefined;
  return {
    about: t?.about ?? aboutData,
    experience: t
      ? experienceData.map((e, i) => ({ ...e, ...t.experience[i] }))
      : experienceData,
    projects: localizeProjects(projectsData, t),
    aiProjects: localizeProjects(aiProjectsData, t),
    education: t?.education ?? educationData
  };
}
