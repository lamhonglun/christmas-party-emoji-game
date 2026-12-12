import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const questions = JSON.parse(readFileSync(join(root, 'src/data/questions.json'), 'utf8'));
const source = readFileSync(join(root, 'docs/question-bank.txt'), 'utf8');

const errors = [];

if (!Array.isArray(questions) || questions.length !== 100) {
  errors.push(`Expected 100 questions, got ${questions?.length}`);
}

const chengyu = questions.filter((q) => q.category === '四字成語');
const cizi = questions.filter((q) => q.category === '四字詞');
if (chengyu.length !== 50) errors.push(`Expected 50 四字成語, got ${chengyu.length}`);
if (cizi.length !== 50) errors.push(`Expected 50 四字詞, got ${cizi.length}`);

const required = ['id', 'category', 'emoji', 'meaning', 'firstCharHint', 'answer'];
questions.forEach((q, index) => {
  required.forEach((key) => {
    if (typeof q[key] !== 'string' || q[key].length === 0) {
      errors.push(`Item ${index} missing ${key}`);
    }
  });
  if (q.answer?.length !== 4) errors.push(`${q.id} answer length ${q.answer?.length}`);
  const expectedHint = `${q.answer?.[0]} _ _ _`;
  if (q.firstCharHint !== expectedHint) {
    errors.push(`${q.id} firstCharHint mismatch: ${q.firstCharHint}`);
  }
  const num = Number(String(q.id).replace(/^q/, ''));
  if (num >= 1 && num <= 50 && q.category !== '四字成語') {
    errors.push(`${q.id} should be 四字成語`);
  }
  if (num >= 51 && num <= 100 && q.category !== '四字詞') {
    errors.push(`${q.id} should be 四字詞`);
  }
  if (!source.includes(q.answer)) errors.push(`${q.id} answer not in source text`);
  if (!source.includes(q.meaning)) errors.push(`${q.id} meaning not in source text`);
  if (!source.includes(q.emoji)) errors.push(`${q.id} emoji not in source text`);
});

const q41 = questions.find((q) => q.id === 'q41');
if (!q41 || q41.emoji !== '👀🍑🤤' || q41.answer !== '望梅止渴') {
  errors.push(`q41 mismatch: ${JSON.stringify(q41)}`);
}

const ids = new Set(questions.map((q) => q.id));
if (ids.size !== 100) errors.push('Duplicate ids');

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('questions.json OK: 100 items, 50 四字成語 + 50 四字詞, source text match.');
