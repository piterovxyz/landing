import type { Content, Lang } from './content.ts';
import { email, github, phone, repo } from './content.ts';

async function loadFont(url: string) {
  const bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

interface WriteOptions {
  size?: number;
  bold?: boolean;
  indent?: number;
  gap?: number;
  gray?: number;
}

export async function generateCvPdf(t: Content, lang: Lang) {
  const [{ jsPDF }, regular, bold] = await Promise.all([
    import('jspdf'),
    loadFont('/fonts/LiberationSans-Regular.ttf'),
    loadFont('/fonts/LiberationSans-Bold.ttf'),
  ]);

  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  doc.addFileToVFS('LiberationSans-Regular.ttf', regular);
  doc.addFont('LiberationSans-Regular.ttf', 'LiberationSans', 'normal');
  doc.addFileToVFS('LiberationSans-Bold.ttf', bold);
  doc.addFont('LiberationSans-Bold.ttf', 'LiberationSans', 'bold');

  const margin = 15;
  const pageHeight = doc.internal.pageSize.getHeight();
  const textWidth = doc.internal.pageSize.getWidth() - margin * 2;
  let y = margin;

  const write = (
    text: string,
    { size = 9, bold: isBold = false, indent = 0, gap = 1, gray = 0 }: WriteOptions = {},
  ) => {
    doc.setFont('LiberationSans', isBold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(gray);
    const lineHeight = size * 0.3528 * 1.4;
    for (const line of doc.splitTextToSize(text, textWidth - indent)) {
      if (y + lineHeight > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
      y += lineHeight;
      doc.text(line, margin + indent, y);
    }
    y += gap;
  };

  const heading = (text: string) => {
    y += 3;
    write(text, { size: 10, bold: true, gap: 0 });
    doc.setDrawColor(0);
    doc.line(margin, y + 1, margin + textWidth, y + 1);
    y += 3;
  };

  write(t.name, { size: 18, bold: true, gap: 0 });
  write(t.title, { size: 11, bold: true, gap: 0 });
  write(`${t.location} | ${phone} | ${email} | ${github}`, { gap: 2 });

  heading(t.headings.about);
  write(t.about);

  heading(t.headings.skills);
  for (const skill of t.skills) write(`${skill.label}: ${skill.items}`, { gap: 0.5 });

  heading(t.headings.experience);
  for (const job of t.jobs) {
    y += 1;
    write(`${job.name} | ${t.website} (${job.url}) | Backend Developer`, {
      bold: true,
      gap: 0,
    });
    write(job.period, { gray: 90, gap: 0.5 });
    for (const bullet of job.bullets) write(`• ${bullet}`, { indent: 4, gap: 0.5 });
  }

  heading(t.headings.projects);
  write(`${t.project.name} | ${t.project.status}`, { bold: true, gap: 0.5 });
  write(t.project.text, { gap: 0.5 });
  write(`${t.project.repoLabel} https://${repo}`);

  heading(t.headings.languages);
  write(t.spokenLanguages.map((item) => `${item.label}: ${item.level}`).join('   |   '));

  doc.save(`Artur_Piterov_CV_${lang}.pdf`);
}
