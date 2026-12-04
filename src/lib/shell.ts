import { email, github, telegram } from '../content/index.ts';
import type { Content } from '../content/types.ts';
import { type Lang, languages } from './i18n.ts';

export const sections = [
  { id: 'whoami', file: 'whoami' },
  { id: 'projects', file: 'projects/' },
  { id: 'skills', file: 'skills.ts' },
  { id: 'experience', file: 'experience.log' },
  { id: 'education', file: 'education.env' },
  { id: 'contact', file: 'contact.sh' },
] as const;

export type SectionId = (typeof sections)[number]['id'];

export type Line = { text: string; tone?: 'muted' | 'accent' | 'error'; href?: string };

export type Effect =
  | { kind: 'open'; url: string }
  | { kind: 'scroll'; id: SectionId }
  | { kind: 'lang'; lang: Lang }
  | { kind: 'theme' }
  | { kind: 'pdf' }
  | { kind: 'clear' };

export type Output = { lines: Line[]; effect?: Effect };

type Command = keyof Content['ui']['terminal']['commands'];

export const DEFAULT_COMMAND: Command = 'telegram';

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '');

const display = (url: string) => url.replace(/^(https?:\/\/|mailto:)/, '');

const isCommand = (t: Content, name: string): name is Command =>
  Object.hasOwn(t.ui.terminal.commands, name);

export function commandNames(t: Content): string[] {
  return Object.keys(t.ui.terminal.commands);
}

export function complete(t: Content, input: string): string {
  const [head = '', ...rest] = input.trimStart().split(/\s+/);
  if (rest.length > 0 || !head) return input;
  const matches = commandNames(t).filter((name) => name.startsWith(head));
  return matches.length === 1 ? `${matches[0]} ` : input;
}

function open(t: Content, url: string): Output {
  return {
    lines: [
      { text: fill(t.ui.terminal.opening, { target: display(url) }), tone: 'muted', href: url },
    ],
    effect: { kind: 'open', url },
  };
}

export function run(t: Content, input: string): Output {
  const [name = DEFAULT_COMMAND, ...args] = input.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const terminal = t.ui.terminal;

  if (!isCommand(t, name)) {
    return { lines: [{ text: fill(terminal.notFound, { cmd: name }), tone: 'error' }] };
  }

  switch (name) {
    case 'help': {
      const width = Math.max(...commandNames(t).map((command) => command.length)) + 3;
      return {
        lines: commandNames(t).map((command) => ({
          text: `${command.padEnd(width)}${terminal.commands[command as Command]}`,
        })),
      };
    }
    case 'whoami':
      return {
        lines: [
          { text: `${t.name}, ${t.title}`, tone: 'accent' },
          { text: t.location, tone: 'muted' },
          { text: t.about },
        ],
      };
    case 'telegram':
      return open(t, telegram);
    case 'email':
      return open(t, `mailto:${email}`);
    case 'github':
      return open(t, github);
    case 'pdf':
      return { lines: [{ text: terminal.buildingPdf, tone: 'muted' }], effect: { kind: 'pdf' } };
    case 'cd': {
      const target = sections.find((section) => section.id === args[0]?.replace(/\/$/, ''));
      if (!target) {
        const list = sections.map((section) => section.id).join(', ');
        return {
          lines: [{ text: fill(terminal.noSection, { arg: args[0] ?? '', list }), tone: 'error' }],
        };
      }
      return { lines: [], effect: { kind: 'scroll', id: target.id } };
    }
    case 'lang': {
      const lang = languages.find((code) => code === args[0]);
      if (!lang) return { lines: [{ text: terminal.commands.lang, tone: 'muted' }] };
      return { lines: [], effect: { kind: 'lang', lang } };
    }
    case 'theme':
      return { lines: [], effect: { kind: 'theme' } };
    case 'clear':
      return { lines: [], effect: { kind: 'clear' } };
  }
}
