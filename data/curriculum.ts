import { Curriculum } from '../types';
import { hsk1Data } from './hsk1';
import { hsk2Data } from './hsk2';
import { hsk3Data } from './hsk3';
import { hsk4Data } from './hsk4';

const curriculum: Curriculum = {
  title: {
    vi: "IVS Mandarin Learners",
    en: "IVS Mandarin Learners",
    zh: "IVS 普通话学习者"
  },
  levels: [
    hsk1Data,
    hsk2Data,
    hsk3Data,
    hsk4Data,
  ],
};

export default curriculum;