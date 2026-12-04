import { type FormEvent, type KeyboardEvent, useRef, useState } from 'react';
import { telegram } from '../content/index.ts';
import type { Content } from '../content/types.ts';
import { complete, DEFAULT_COMMAND, type Effect, type Line, run } from '../lib/shell.ts';
import { Pane } from './Pane.tsx';

type Entry = { id: number; command: string; lines: Line[] };

function Prompt() {
  return (
    <span className="prompt" aria-hidden="true">
      <span className="prompt-user">work@piterov.xyz</span> <span className="prompt-path">~</span>{' '}
      <span className="sign">$</span>
    </span>
  );
}

function OutputLine({ line }: { line: Line }) {
  const className = line.tone ? `out out-${line.tone}` : 'out';
  if (line.href) {
    return (
      <p className={className}>
        <a href={line.href} target="_blank" rel="noopener noreferrer">
          {line.text}
        </a>
      </p>
    );
  }
  return <p className={className}>{line.text}</p>;
}

export function Terminal({ t, onEffect }: { t: Content; onEffect: (effect: Effect) => void }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState('');
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const nextId = useRef(0);

  function submit(event: FormEvent) {
    event.preventDefault();
    const command = value.trim() || DEFAULT_COMMAND;
    const output = run(t, command);
    history.current = [...history.current, command];
    cursor.current = history.current.length;
    setValue('');
    if (output.effect?.kind === 'clear') {
      setEntries([]);
      return;
    }
    nextId.current += 1;
    setEntries((previous) => [...previous, { id: nextId.current, command, lines: output.lines }]);
    if (output.effect) onEffect(output.effect);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Tab' && value.trim()) {
      const completed = complete(t, value);
      if (completed !== value) {
        event.preventDefault();
        setValue(completed);
      }
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const step = event.key === 'ArrowUp' ? -1 : 1;
      const next = Math.min(history.current.length, Math.max(0, cursor.current + step));
      if (next === cursor.current) return;
      event.preventDefault();
      cursor.current = next;
      setValue(history.current[next] ?? '');
    }
  }

  return (
    <Pane className="terminal-pane" title="contact.sh" meta="zsh">
      <div className="terminal">
        <p className="out out-muted"># {t.ui.contactIntro}</p>
        <div className="terminal-log" aria-live="polite">
          {entries.map((entry) => (
            <div key={entry.id} className="terminal-entry">
              <p className="out">
                <Prompt /> {entry.command}
              </p>
              {entry.lines.map((line) => (
                <OutputLine key={line.text} line={line} />
              ))}
            </div>
          ))}
        </div>
        <form
          className="terminal-form"
          action={telegram}
          target="_blank"
          onSubmit={submit}
          rel="noopener"
        >
          <label className="terminal-line">
            <Prompt />
            <span className="visually-hidden">{t.ui.terminal.label}</span>
            <input
              className="terminal-input"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder={DEFAULT_COMMAND}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              enterKeyHint="go"
            />
          </label>
        </form>
        <p className="terminal-hint">{t.ui.terminal.hint}</p>
      </div>
    </Pane>
  );
}
