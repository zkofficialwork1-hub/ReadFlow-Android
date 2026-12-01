import { detectSections, splitSentences } from './structure';

test('preserves sentence order without inventing content', () => {
  expect(splitSentences('First sentence. Second sentence!')).toEqual(['First sentence.', 'Second sentence!']);
});

test('detects explicit headings and keeps section text', () => {
  expect(detectSections(['INTRODUCTION', 'ReadFlow keeps files local.', '2. Next', 'Second section.'])).toEqual([
    { id: '0', title: 'INTRODUCTION', text: 'ReadFlow keeps files local.' },
    { id: '1', title: '2. Next', text: 'Second section.' },
  ]);
});
