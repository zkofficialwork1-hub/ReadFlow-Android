import { Section } from './types';

export function splitSentences(text: string): string[] {
  return text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map(x => x.trim()).filter(Boolean) ?? [];
}

export function detectSections(lines: string[]): Section[] {
  const sections: Section[] = [];
  let title = 'Document';
  let body: string[] = [];
  const flush = () => { if (body.join(' ').trim()) sections.push({ id: String(sections.length), title, text: body.join('\n').trim() }); body = []; };
  for (const line of lines) {
    const text = line.trim(); if (!text) continue;
    const heading = /^(\d+(\.\d+)*[.)]?\s+|[A-Z][A-Z\s\-]{3,}$|.{1,70}:$)/.test(text) && text.length < 100;
    if (heading) { flush(); title = text; } else body.push(text);
  }
  flush();
  return sections.length ? sections : [{ id: '0', title: 'Document', text: lines.join('\n').trim() }];
}
