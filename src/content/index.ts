import type { Lang } from '../lib/i18n.ts';
import { en } from './en.ts';
import { ru } from './ru.ts';
import type { Content } from './types.ts';

export const phone = '+37455084463';
export const email = 'work@piterov.xyz';
export const github = 'https://github.com/piterovxyz';
export const telegram = 'https://t.me/piterovxyz';

export const content: Record<Lang, Content> = { en, ru };

export const pageTitle = (t: Content) => `${t.name} - ${t.title}`;

export const skillList = (t: Content) => [
  ...new Set(t.skills.flatMap((skill) => skill.items.split(/,\s*(?![^()[\]]*[)\]])/))),
];
