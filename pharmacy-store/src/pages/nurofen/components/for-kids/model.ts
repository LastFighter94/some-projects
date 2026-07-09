import SymptomHot from '@/public/nurofen/nurofen-kids/symptoms/hot.png';
import SymptomTooth from '@/public/nurofen/nurofen-kids/symptoms/tooth.png';
import SymptomGrip from '@/public/nurofen/nurofen-kids/symptoms/grip.png';
import SymptomHead from '@/public/nurofen/nurofen-kids/symptoms/head.png';
import SymptomOther from '@/public/nurofen/nurofen-kids/symptoms/other.png';

interface ISymptom {
  image: string;
  name: string;
}

export const symptoms: ISymptom[] = [
  {
    image: SymptomHot,
    name: 'жар у детей',
  },
  {
    image: SymptomTooth,
    name: 'зубная боль',
  },
  {
    image: SymptomGrip,
    name: 'грипп и простудные заболевания',
  },
  {
    image: SymptomHead,
    name: 'головная боль у детей',
  },
  {
    image: SymptomOther,
    name: 'различные виды боли',
  },
];
