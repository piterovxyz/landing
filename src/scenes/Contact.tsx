import { SceneHead } from '../components/Pane.tsx';
import { Terminal } from '../components/Terminal.tsx';
import { email, telegram } from '../content/index.ts';
import type { Content } from '../content/types.ts';
import type { Effect } from '../lib/shell.ts';

export function Contact({ t, onEffect }: { t: Content; onEffect: (effect: Effect) => void }) {
  return (
    <section
      id="contact"
      className="scene scene-close"
      data-sc-act="flow"
      aria-labelledby="contact-title"
    >
      <SceneHead id="contact-title" command="./contact.sh" title={t.headings.contact} />
      <Terminal t={t} onEffect={onEffect} />
      <p className="close-actions">
        <a
          className="button button-primary"
          href={telegram}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.ui.contactCta}
        </a>
        <a className="close-mail" href={`mailto:${email}`}>
          {email}
        </a>
      </p>
    </section>
  );
}
