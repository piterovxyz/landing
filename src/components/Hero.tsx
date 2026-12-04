import type { ReactNode } from 'react';
import { email, github, phone } from '../content/index.ts';
import type { Content } from '../content/types.ts';

export function Hero({ t, children }: { t: Content; children?: ReactNode }) {
  return (
    <header className="entry hero">
      <img src="/avatar.jpeg" alt={t.name} width="112" height="112" className="avatar" />
      <div>
        <h1 className="name">{t.name}</h1>
        <p className="role">{t.title}</p>
        <p className="lead">{t.about}</p>
        <ul className="contacts">
          <li className="contact-place">{t.location}</li>
          <li>
            <a href={`mailto:${email}`}>{email}</a>
          </li>
          <li>
            <a href={`tel:${phone}`}>{phone}</a>
          </li>
          <li>
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
        </ul>
        {children}
      </div>
    </header>
  );
}
