import { Pane, SceneHead } from '../components/Pane.tsx';
import type { Content } from '../content/types.ts';

type Kind = 'kw' | 'str' | 'punct' | 'name';
type Token = { text: string; kind?: Kind };
type Line = { key: string; tokens: (Token & { id: string })[] };

const INLINE_LIMIT = 66;

const quote = (text: string) => `'${text.replaceAll("'", "\\'")}'`;

const line = (key: string, tokens: Token[]): Line => ({
  key,
  tokens: tokens.map((token, position) => ({ ...token, id: `${key}:${position}` })),
});

const join = (items: string[]): Token[] =>
  items.flatMap((item, index) => [
    ...(index ? [{ text: ', ', kind: 'punct' as const }] : []),
    { text: quote(item), kind: 'str' as const },
  ]);

function codeLines(t: Content): Line[] {
  const lines: Line[] = [
    line('open', [
      { text: 'export', kind: 'kw' },
      { text: ' ' },
      { text: 'const', kind: 'kw' },
      { text: ' ' },
      { text: 'stack', kind: 'name' },
      { text: ' = {', kind: 'punct' },
    ]),
  ];
  for (const skill of t.skills) {
    const items = skill.items.split(/,\s*(?![^()[\]]*[)\]])/);
    const key: Token[] = [
      { text: '  ' },
      { text: quote(skill.label), kind: 'str' },
      { text: ': ', kind: 'punct' },
    ];
    const inline = `  ${quote(skill.label)}: [${items.map(quote).join(', ')}],`;
    if (inline.length <= INLINE_LIMIT) {
      lines.push(
        line(skill.label, [
          ...key,
          { text: '[', kind: 'punct' },
          ...join(items),
          { text: '],', kind: 'punct' },
        ]),
      );
      continue;
    }
    lines.push(line(skill.label, [...key, { text: '[', kind: 'punct' }]));
    for (const item of items) {
      lines.push(
        line(`${skill.label}/${item}`, [
          { text: '    ' },
          { text: quote(item), kind: 'str' },
          { text: ',', kind: 'punct' },
        ]),
      );
    }
    lines.push(line(`${skill.label}/end`, [{ text: '  ],', kind: 'punct' }]));
  }
  lines.push(
    line('close', [
      { text: '} ', kind: 'punct' },
      { text: 'as', kind: 'kw' },
      { text: ' ' },
      { text: 'const', kind: 'kw' },
      { text: ';', kind: 'punct' },
    ]),
  );
  return lines;
}

export function Skills({ t }: { t: Content }) {
  const lines = codeLines(t);

  return (
    <section id="skills" className="scene scene-last" data-sc-act="flow" aria-labelledby="skills-title">
      <SceneHead id="skills-title" command="cat skills.ts" title={t.headings.skills} />
      <Pane className="editor" title="skills.ts" meta="TypeScript">
        <pre className="code">
          <code>
            {lines.map((codeLine) => (
              <span key={codeLine.key} className="ln">
                {codeLine.tokens.map((token) =>
                  token.kind ? (
                    <span key={token.id} className={`tok-${token.kind}`}>
                      {token.text}
                    </span>
                  ) : (
                    token.text
                  ),
                )}
                {'\n'}
              </span>
            ))}
          </code>
        </pre>
      </Pane>
    </section>
  );
}
