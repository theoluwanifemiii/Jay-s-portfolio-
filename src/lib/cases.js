import home from '@/content/home.json';
import studies from '@/content/case-studies.json';

const CASE_THEMES = ['dark', 'accent', 'light'];

/** Homepage case data merged with its long-form case study content. */
export const cases = home.work.cases.map((item, i) => ({
  ...item,
  theme: item.theme || CASE_THEMES[i % CASE_THEMES.length],
  study: studies[item.id] || {},
}));

export const getCase = (id) => cases.find((c) => c.id === id);
