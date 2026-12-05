import { SceneHead } from '../components/Pane.tsx';
import type { Content } from '../content/types.ts';

type Kind = 'kw' | 'str' | 'punct' | 'name';
type Token = { text: string; kind?: Kind };
type Line = { key: string; tokens: (Token & { id: string })[] };

const LINE_LIMIT = 58;

const quote = (text: string) => `'${text.replaceAll("'", "\\'")}'`;

const line = (key: string, tokens: Token[]): Line => ({
  key,
  tokens: tokens.map((token, position) => ({ ...token, id: `${key}:${position}` })),
});

const splitItems = (items: string) => items.split(/,\s*(?![^()[\]]*[)\]])/);

function wrap(items: string[], indent: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  for (const item of items) {
    const candidate = [...row, item];
    const width = indent.length + candidate.map(quote).join(', ').length + 1;
    if (row.length && width > LINE_LIMIT) {
      rows.push(row);
      row = [item];
    } else {
      row = candidate;
    }
  }
  if (row.length) rows.push(row);
  return rows;
}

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
    const items = splitItems(skill.items);
    const key: Token[] = [
      { text: '  ' },
      { text: quote(skill.label), kind: 'str' },
      { text: ': ', kind: 'punct' },
    ];
    const inline = `  ${quote(skill.label)}: [${items.map(quote).join(', ')}],`;
    if (inline.length <= LINE_LIMIT) {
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
    for (const row of wrap(items, '    ')) {
      lines.push(
        line(`${skill.label}/${row[0]}`, [
          { text: '    ' },
          ...join(row),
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
    <section
      id="skills"
      className="scene scene-last"
      data-sc-act="flow"
      aria-labelledby="skills-title"
    >
      <SceneHead id="skills-title" command="cat skills.ts" title={t.headings.skills} />
      <div className="pane split">
        <div className="split-bar">
          <span className="split-tab" aria-hidden="true">
            skills.ts
          </span>
          <span className="split-tab">console.table(stack)</span>
        </div>
        <div className="split-body">
          <pre className="code" aria-hidden="true">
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
          <div className="split-preview">
            <table className="skill-table">
              <thead>
                <tr>
                  <th scope="col">(index)</th>
                  <th scope="col">values</th>
                </tr>
              </thead>
              <tbody>
                {t.skills.map((skill) => {
                  const items = splitItems(skill.items);
                  return (
                    <tr key={skill.label}>
                      <th scope="row">{skill.label}</th>
                      <td>{items.join(', ')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
