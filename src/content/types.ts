export type Result = {
  label: string;
  before: { value: number; text: string };
  after: { value: number; text: string };
  change: string;
};

export type Content = {
  name: string;
  title: string;
  description: string;
  location: string;
  downloadPdf: string;
  generatingPdf: string;
  themeDark: string;
  themeLight: string;
  before: string;
  after: string;
  headings: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    education: string;
    languages: string;
  };
  about: string;
  skills: { label: string; items: string }[];
  jobs: {
    title: string;
    company: string;
    description: string;
    url: string;
    period: string;
    bullets: string[];
    results?: Result[];
  }[];
  repoLabel: string;
  projects: { name: string; status: string; text: string; repo: string }[];
  education: { degree: string; institution: string; period: string }[];
  spokenLanguages: { label: string; level: string }[];
};
