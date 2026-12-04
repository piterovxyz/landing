import type { jsPDF as JsPdf } from 'jspdf';
import { email, github, pageTitle, phone, skillList, telegram } from '../content/index.ts';
import type { Content } from '../content/types.ts';
import type { Lang } from './i18n.ts';

async function loadFont(url: string) {
  const bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

type Layout = {
  margin: number;
  bodySize: number;
  lineFactor: number;
  spacing: number;
};

const LAYOUTS = [
  { margin: 15, bodySize: 9, lineFactor: 1.4, spacing: 1 },
  { margin: 13, bodySize: 9, lineFactor: 1.35, spacing: 0.8 },
  { margin: 12, bodySize: 9, lineFactor: 1.3, spacing: 0.65 },
  { margin: 11, bodySize: 9, lineFactor: 1.25, spacing: 0.6 },
  { margin: 11, bodySize: 8.5, lineFactor: 1.3, spacing: 0.6 },
] as const satisfies readonly Layout[];

type TextStyle = {
  size?: number;
  bold?: boolean;
  gray?: number;
  gap?: number;
};

type WriteOptions = TextStyle & { indent?: number };

type Segment = { text: string; url?: string };

type Fonts = { regular: string; bold: string };

const SEPARATOR = ' | ';
const PT_TO_MM = 0.3528;

const NBSP = ' ';
const keepTogether = (text: string) =>
  text
    .replaceAll(' → ', `${NBSP}→${NBSP}`)
    .replace(/(\d) (?=(?:s|с|ms|мс|GB|MB|ГБ|МБ)(?!\p{L}))/gu, `$1${NBSP}`);

const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function renderCv(JsPdfClass: typeof JsPdf, t: Content, lang: Lang, fonts: Fonts, layout: Layout) {
  const { margin, bodySize, lineFactor, spacing } = layout;

  const doc = new JsPdfClass({ unit: 'mm', format: 'a4' });
  doc.addFileToVFS('LiberationSans-Regular.ttf', fonts.regular);
  doc.addFont('LiberationSans-Regular.ttf', 'LiberationSans', 'normal');
  doc.addFileToVFS('LiberationSans-Bold.ttf', fonts.bold);
  doc.addFont('LiberationSans-Bold.ttf', 'LiberationSans', 'bold');

  doc.setProperties({
    title: pageTitle(t),
    subject: t.title,
    author: t.name,
    keywords: skillList(t).join(', '),
    creator: t.name,
  });
  doc.setLanguage(lang);

  const pageHeight = doc.internal.pageSize.getHeight();
  const textWidth = doc.internal.pageSize.getWidth() - margin * 2;
  const lineHeightOf = (size: number) => size * PT_TO_MM * lineFactor;
  const bodyLine = lineHeightOf(bodySize);
  let y = margin;

  const ensureSpace = (height: number) => {
    if (y + height > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const setStyle = ({ size = bodySize, bold: isBold = false, gray = 0 }: TextStyle) => {
    doc.setFont('LiberationSans', isBold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(gray);
  };

  const linesOf = (text: string, { indent = 0, ...style }: WriteOptions = {}): string[] => {
    setStyle(style);
    return doc.splitTextToSize(keepTogether(text), textWidth - indent);
  };

  const write = (text: string, { gap = 1, ...options }: WriteOptions = {}) => {
    const lineHeight = lineHeightOf(options.size ?? bodySize);
    for (const line of linesOf(text, options)) {
      ensureSpace(lineHeight);
      y += lineHeight;
      doc.text(line, margin + (options.indent ?? 0), y);
    }
    y += gap * spacing;
  };

  const writeSegments = (
    segments: Segment[],
    { gap = 1, separator = SEPARATOR, ...style }: TextStyle & { separator?: string } = {},
  ) => {
    setStyle(style);
    const size = style.size ?? bodySize;
    const lineHeight = lineHeightOf(size);
    ensureSpace(lineHeight);
    y += lineHeight;
    doc.text(segments.map((segment) => segment.text).join(separator), margin, y);

    const linkHeight = size * PT_TO_MM * 1.15;
    let x = margin;
    for (const segment of segments) {
      const width = doc.getTextWidth(segment.text);
      if (segment.url) doc.link(x, y - linkHeight * 0.8, width, linkHeight, { url: segment.url });
      x += width + doc.getTextWidth(separator);
    }
    y += gap * spacing;
  };

  const heading = (text: string, keep = bodyLine) => {
    const before = 3 * spacing;
    const after = Math.max(3 * spacing, 2);
    ensureSpace(before + lineHeightOf(10) + after + keep);
    y += before;
    write(text.toLocaleUpperCase(lang), { size: 10, bold: true, gap: 0 });
    doc.setDrawColor(0);
    doc.line(margin, y + 1, margin + textWidth, y + 1);
    y += after;
  };

  write(t.name, { size: 18, bold: true, gap: 0 });
  write(t.title, { size: 11, bold: true, gap: 0 });
  writeSegments(
    [
      { text: t.location },
      { text: phone, url: `tel:${phone}` },
      { text: email, url: `mailto:${email}` },
      { text: displayUrl(github), url: github },
      { text: displayUrl(telegram), url: telegram },
    ],
    { gap: 2 },
  );

  heading(t.headings.about);
  write(t.about);

  const projectHeight = (text: string) => bodyLine * (2 + linesOf(text).length) + 2 * spacing;
  heading(t.headings.projects, projectHeight(t.projects[0]?.text ?? ''));
  t.projects.forEach((project, index) => {
    if (index > 0) {
      ensureSpace(spacing + projectHeight(project.text));
      y += spacing;
    }
    const url = `https://${project.repo}`;
    write(`${project.name} | ${project.status}`, { bold: true, gap: 0.5 });
    write(project.text, { gap: 0.5 });
    writeSegments([{ text: t.repoLabel }, { text: url, url }], { separator: ' ' });
  });

  heading(t.headings.skills);
  for (const skill of t.skills) write(`${skill.label}: ${skill.items}`, { gap: 0.5 });

  const jobHeaderHeight = spacing + bodyLine * 3 + 0.5 * spacing;
  heading(t.headings.experience, jobHeaderHeight);
  for (const job of t.jobs) {
    ensureSpace(jobHeaderHeight);
    y += spacing;
    write(`${job.title} | ${job.company}`, { bold: true, gap: 0 });
    writeSegments(
      [
        { text: job.period },
        { text: job.description },
        { text: displayUrl(job.url), url: job.url },
      ],
      { gray: 90, gap: 0.5 },
    );
    for (const bullet of job.bullets) write(`• ${bullet}`, { indent: 4, gap: 0.5 });
  }

  if (t.education.length > 0) {
    heading(t.headings.education);
    for (const item of t.education) {
      write(`${item.degree} | ${item.institution} | ${item.period}`, { gap: 0.5 });
    }
  }

  heading(t.headings.languages);
  write(t.spokenLanguages.map((item) => `${item.label}: ${item.level}`).join('   |   '));

  return doc;
}

export async function generateCvPdf(t: Content, lang: Lang) {
  const [{ jsPDF }, regular, bold] = await Promise.all([
    import('jspdf'),
    loadFont('/fonts/LiberationSans-Regular.ttf'),
    loadFont('/fonts/LiberationSans-Bold.ttf'),
  ]);

  let doc = renderCv(jsPDF, t, lang, { regular, bold }, LAYOUTS[0]);
  for (const layout of LAYOUTS.slice(1)) {
    if (doc.getNumberOfPages() === 1) break;
    doc = renderCv(jsPDF, t, lang, { regular, bold }, layout);
  }

  doc.save(`Artur_Piterov_CV_${lang}.pdf`);
}
