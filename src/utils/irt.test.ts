import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateTryOutIRT,
  estimateThetaEAP,
  probability3PL,
  thetaToScaledScore,
} from './irt';
import type { OptionKey, QuestionItem, StimulusGroup } from '../types/exam';

function makeQuestion(num: number, b: number, a = 1.1, c = 0.15): QuestionItem {
  return {
    number: num,
    stimulusId: 't1',
    competency: 'Inferensi',
    type: 'multiple-choice',
    stem: `Pertanyaan uji ${num}`,
    options: [
      { key: 'A', text: 'Opsi A' },
      { key: 'B', text: 'Opsi B' },
      { key: 'C', text: 'Opsi C' },
      { key: 'D', text: 'Opsi D' },
      { key: 'E', text: 'Opsi E' },
    ],
    correctAnswer: 'C',
    irt: { discrimination: a, difficulty: b, guessing: c },
    explanation: {
      summary: 'Ringkasan',
      formalExplanation: 'Formal',
      stimulusAnalysis: 'Analisis',
      reasoningSteps: ['Langkah 1'],
      whyCorrect: 'Benar',
      optionAnalyses: [
        { key: 'A', reason: 'Salah A' },
        { key: 'B', reason: 'Salah B' },
        { key: 'C', reason: 'Benar C' },
        { key: 'D', reason: 'Salah D' },
        { key: 'E', reason: 'Salah E' },
      ],
      fastTrackStrategy: 'Cepat',
      snbtTips: 'Tip',
    },
  };
}

const sampleStimuli: StimulusGroup[] = [
  {
    id: 't1',
    order: 1,
    label: 'Teks 1',
    title: 'Uji Coba',
    subtitle: 'Subjudul',
    sourceNote: 'Sumber',
    questionRangeLabel: 'Soal 1 s.d. 4',
    introInstruction: 'Baca teks.',
    paragraphs: ['Paragraf uji.'],
    footerMotivation: 'Semangat!',
    questions: [
      makeQuestion(1, -1.2, 1.0, 0.15),
      makeQuestion(2, -0.3, 1.2, 0.15),
      makeQuestion(3, 0.6, 1.3, 0.15),
      makeQuestion(4, 1.4, 1.5, 0.15),
    ],
  },
];

test('probability3PL strictly respects lower asymptote guessing parameter and monotonicity', () => {
  const low = probability3PL(-4, 1.2, 0, 0.15);
  const mid = probability3PL(0, 1.2, 0, 0.15);
  const high = probability3PL(4, 1.2, 0, 0.15);
  assert.ok(low >= 0.15 && low < 0.2);
  assert.ok(mid > low && mid < high);
  assert.ok(high > 0.99);
});

test('all unanswered or all wrong yields minimum 200 and all correct yields maximum 800', () => {
  const emptyRes = evaluateTryOutIRT(sampleStimuli, {});
  assert.equal(emptyRes.score, 200);
  assert.equal(emptyRes.correctCount, 0);
  assert.equal(emptyRes.unansweredCount, 4);

  const allWrong: Record<number, OptionKey> = { 1: 'A', 2: 'A', 3: 'A', 4: 'A' };
  const wrongRes = evaluateTryOutIRT(sampleStimuli, allWrong);
  assert.equal(wrongRes.score, 200);
  assert.equal(wrongRes.wrongCount, 4);

  const allRight: Record<number, OptionKey> = { 1: 'C', 2: 'C', 3: 'C', 4: 'C' };
  const rightRes = evaluateTryOutIRT(sampleStimuli, allRight);
  assert.equal(rightRes.score, 800);
  assert.equal(rightRes.correctCount, 4);
  assert.equal(rightRes.category, 'Unggul');
});

test('IRT rewards solving harder, higher-discrimination items over easier items', () => {
  // Same raw count (1 right out of 4), different item difficulty
  const easyOnly: Record<number, OptionKey> = { 1: 'C', 2: 'A', 3: 'A', 4: 'A' };
  const hardOnly: Record<number, OptionKey> = { 1: 'A', 2: 'A', 3: 'A', 4: 'C' };

  const easyEval = evaluateTryOutIRT(sampleStimuli, easyOnly);
  const hardEval = evaluateTryOutIRT(sampleStimuli, hardOnly);

  assert.ok(
    hardEval.theta > easyEval.theta,
    `Expected hardOnly theta (${hardEval.theta}) > easyOnly theta (${easyEval.theta})`
  );
  assert.ok(hardEval.score >= easyEval.score);
  assert.ok(hardEval.score >= 200 && hardEval.score <= 800);
});

test('estimateThetaEAP and evaluateTryOutIRT are 100% deterministic', () => {
  const answers: Record<number, OptionKey> = { 1: 'C', 2: 'C', 3: 'B', 4: 'D' };
  const run1 = evaluateTryOutIRT(sampleStimuli, answers);
  const run2 = evaluateTryOutIRT(sampleStimuli, answers);
  assert.deepEqual(run1, run2);

  const r1 = estimateThetaEAP([{ question: sampleStimuli[0].questions[1], isCorrect: true }]);
  const r2 = estimateThetaEAP([{ question: sampleStimuli[0].questions[1], isCorrect: true }]);
  assert.deepEqual(r1, r2);
});

test('thetaToScaledScore stays bounded strictly between 200 and 800', () => {
  assert.equal(thetaToScaledScore(-10, 1, 30), 200);
  assert.equal(thetaToScaledScore(10, 29, 30), 800);
  const mid = thetaToScaledScore(0, 15, 30);
  assert.equal(mid, 500);
});
