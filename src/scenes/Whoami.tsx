import { Pane } from '../components/Pane.tsx';
import enSource from '../content/en.ts?raw';
import { email, github, phone, telegram } from '../content/index.ts';
import ruSource from '../content/ru.ts?raw';
import type { Content } from '../content/types.ts';
import type { Lang } from '../lib/i18n.ts';

const sources: Record<Lang, string> = { en: enSource, ru: ruSource };

const excerpt = (source: string) =>
  source
    .split('\n')
    .filter((line) => !line.startsWith('import'))
    .slice(0, 44)
    .join('\n')
    .trim();

const display = (url: string) => url.replace(/^https?:\/\//, '');

export function Whoami({
  t,
  lang,
  pdfBusy,
  onPdf,
}: {
  t: Content;
  lang: Lang;
  pdfBusy: boolean;
  onPdf: () => void;
}) {
  const contacts = [
    { key: 'location', value: t.location },
    { key: 'telegram', value: display(telegram), href: telegram, external: true },
    { key: 'email', value: email, href: `mailto:${email}` },
    { key: 'phone', value: phone, href: `tel:${phone}` },
    { key: 'github', value: display(github), href: github, external: true },
  ];

  return (
    <section id="whoami" className="scene hero" data-sc-act="flow" aria-labelledby="whoami-title">
      <div className="hero-stage">
        <Pane className="plane plane-far" title={`src/content/${lang}.ts`} hidden>
          <pre className="source">{excerpt(sources[lang])}</pre>
        </Pane>

        <Pane className="plane plane-mid" title="zsh" meta="work@piterov.xyz">
          <p className="prompt-line" aria-hidden="true">
            <span className="prompt-user">work@piterov.xyz</span>{' '}
            <span className="prompt-path">~</span> <span className="sign">$</span> whoami
          </p>
          <h1 id="whoami-title" className="hero-name">
            {t.name}
          </h1>
          <p className="hero-role">{t.title}</p>
          <p className="hero-about">{t.about}</p>
          <dl className="kv hero-contacts">
            {contacts.map((contact) => (
              <div key={contact.key} className="kv-row">
                <dt>{contact.key}</dt>
                <dd>
                  {contact.href ? (
                    <a
                      href={contact.href}
                      target={contact.external ? '_blank' : undefined}
                      rel={contact.external ? 'noopener noreferrer' : undefined}
                    >
                      {contact.value}
                    </a>
                  ) : (
                    contact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={telegram}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.ui.contactCta}
            </a>
            <button type="button" className="button" disabled={pdfBusy} onClick={onPdf}>
              {pdfBusy ? t.generatingPdf : t.downloadPdf}
            </button>
          </div>
        </Pane>

        <Pane className="plane plane-near avatar-pane" title="avatar.jpeg" meta="336×336">
          <img src="/avatar.jpeg" alt={t.name} width="336" height="336" className="avatar" />
        </Pane>
      </div>
    </section>
  );
}
