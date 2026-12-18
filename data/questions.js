import { CITATION_QUESTIONS } from './batches/citation.js';
import { SAMPLING_QUESTIONS } from './batches/sampling.js';
import { CONCEPTS_QUESTIONS } from './batches/concepts.js';
import { DESCRIPTIVE_QUESTIONS } from './batches/descriptive.js';
import { INFERENTIAL_PART1_QUESTIONS } from './batches/inferential_part1.js';
import { INFERENTIAL_PART2_QUESTIONS } from './batches/inferential_part2.js';
import { CASES_PART1_QUESTIONS } from './batches/cases_part1.js';
import { CASES_PART2_QUESTIONS } from './batches/cases_part2.js';
import { CASES_PART3_QUESTIONS } from './batches/cases_part3.js';
import { CASES_PART4_QUESTIONS } from './batches/cases_part4.js';

export const EXAM_META = {
  courseCode: 'ENVM7015',
  courseTitle: 'Research Methods and Report Writing in Environmental Management',
  date: '19 December 2026',
  time: '6:30 p.m. - 8:30 p.m. (2 hours)',
  weight: '35% of total course mark',
  realFormat: '50 questions (Section A: 16 True/False; Section B: 34 Multiple Choice)',
  rules: [
    'Open book: 1 piece of A4 paper (printed or handwritten, both sides allowed)',
    'Approved calculator permitted',
    'HB pencil only (no pen) on the OMR answer sheet',
    '1 mark per question, 1 correct answer, no penalty for unanswered questions'
  ]
};

export const TOPICS = [
  { id: 'all', label: 'All Topics', shortLabel: 'All' },
  { id: 'citation', label: 'Citation & Plagiarism', shortLabel: 'Citation' },
  { id: 'sampling', label: 'Sampling Plan & Design', shortLabel: 'Sampling' },
  { id: 'concepts', label: 'Basic Statistical Concepts', shortLabel: 'Concepts' },
  { id: 'descriptive', label: 'Descriptive Statistics', shortLabel: 'Descriptive' },
  { id: 'inferential', label: 'Inferential Statistics', shortLabel: 'Inferential' }
];

export const QUESTIONS = [
  ...CITATION_QUESTIONS,
  ...SAMPLING_QUESTIONS,
  ...CONCEPTS_QUESTIONS,
  ...DESCRIPTIVE_QUESTIONS,
  ...INFERENTIAL_PART1_QUESTIONS,
  ...INFERENTIAL_PART2_QUESTIONS,
  ...CASES_PART1_QUESTIONS,
  ...CASES_PART2_QUESTIONS,
  ...CASES_PART3_QUESTIONS,
  ...CASES_PART4_QUESTIONS
];
