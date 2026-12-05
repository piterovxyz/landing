import { type SectionId, sections } from '../lib/shell.ts';

export function TabBar({ active }: { active: SectionId }) {
  return (
    <nav className="tabs">
      <div className="tabs-inner">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="tab"
            aria-current={section.id === active ? 'true' : undefined}
          >
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
